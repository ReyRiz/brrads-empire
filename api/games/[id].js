import { connectToDatabase } from '../_utils/db';

export default async function handler(req, res) {
  const { method } = req;
  const db = await connectToDatabase();

  switch (method) {
    case 'GET':
      // Fetch a specific game request by ID
      const { id } = req.query;
      const gameRequest = await db.collection('GameRequests').findOne({ _id: id });

      if (!gameRequest) {
        return res.status(404).json({ message: 'Game request not found' });
      }

      return res.status(200).json(gameRequest);

    case 'PUT':
      // Update a specific game request by ID
      const updatedData = req.body;
      const updateResult = await db.collection('GameRequests').updateOne(
        { _id: id },
        { $set: updatedData }
      );

      if (updateResult.modifiedCount === 0) {
        return res.status(404).json({ message: 'Game request not found or no changes made' });
      }

      return res.status(200).json({ message: 'Game request updated successfully' });

    case 'DELETE':
      // Delete a specific game request by ID
      const deleteResult = await db.collection('GameRequests').deleteOne({ _id: id });

      if (deleteResult.deletedCount === 0) {
        return res.status(404).json({ message: 'Game request not found' });
      }

      return res.status(200).json({ message: 'Game request deleted successfully' });

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}