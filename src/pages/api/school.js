import { prisma } from "@/lib/prisma";
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = path.join(process.cwd(), "public/schoolImages");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}${ext}`;
    cb(null, filename);
  },
});

const upload = multer({ storage });

// uplaod image middleware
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

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const schools = await prisma.schools.findMany();
      return res.status(200).json(schools);
    }
    else if (req.method === "POST") {
      // use multer middleware
      await runMiddleware(req, res, upload.single("image"));

      const { name, address, city, state, contact, email_id } = req.body;
      const image = req.file ? `/schoolImages/${req.file.filename}` : null;

      // validate required fields
      if (!name || !address || !city || !state || !contact || !email_id) {
        return res.status(400).json({ error: "All fields are required" });
      }

      const newSchool = await prisma.schools.create({
        data: {
          name,
          address,
          city,
          state,
          contact,
          email_id,
          image: image || "",
        },
      });

      return res.status(201).json(newSchool);
    } else {
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Something went wrong" });
  }
}
