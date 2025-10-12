import { prisma } from "@/lib/prisma";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Middleware runner
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

export const config = {
  api: {
    bodyParser: false,
  },
};

// Helper function to upload buffer to Cloudinary
function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "schoolImages" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
}

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const schools = await prisma.schools.findMany();
      return res.status(200).json(schools);
    } else if (req.method === "POST") {
      // Use multer middleware
      await runMiddleware(req, res, upload.single("image"));

      const { name, address, city, state, contact, email_id } = req.body;

      if (!name || !address || !city || !state || !contact || !email_id) {
        return res.status(400).json({ error: "All fields are required" });
      }

      // Upload image to Cloudinary if exists
      let imageUrl = "";
      if (req.file) {
        imageUrl = await uploadToCloudinary(req.file.buffer);
      }

      const newSchool = await prisma.schools.create({
        data: {
          name,
          address,
          city,
          state,
          contact,
          email_id,
          image: imageUrl,
        },
      });

      return res.status(201).json(newSchool);
    } else {
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Something went wrong", details: error.message });
  }
}
