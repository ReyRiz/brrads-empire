import { connectToDatabase } from '../_utils/db';

export default async function handler(req, res) {
  const { method } = req;
  const db = await connectToDatabase();

  switch (method) {
    case 'GET':
      // Fetch a specific fan art submission by ID
      const { id } = req.query;
      const fanArt = await db.fanArts.findUnique({
        where: { id: parseInt(id) },
      });

      if (!fanArt) {
        return res.status(404).json({ message: 'Fan art not found' });
      }
      return res.status(200).json(fanArt);

    case 'PUT':
      // Update a specific fan art submission by ID
      const updatedFanArt = await db.fanArts.update({
        where: { id: parseInt(req.query.id) },
        data: req.body,
      });
      return res.status(200).json(updatedFanArt);

    case 'DELETE':
      // Delete a specific fan art submission by ID
      await db.fanArts.delete({
        where: { id: parseInt(req.query.id) },
      });
      return res.status(204).end();

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}