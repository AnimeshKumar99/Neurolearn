import { Request, Response } from 'express';
import Progress from '../models/Progress';
import User from '../models/User';

export const getDashboardData = async (req: any, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const progress = await Progress.find({ userId });
    const user = await User.findById(userId).select('xp streak');
    
    res.json({
      progress,
      xp: user?.xp || 0,
      streak: user?.streak || 0
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
