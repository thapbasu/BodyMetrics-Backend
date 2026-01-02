import Measurement from "../models/Measurement.js";

// Get all measurement sets for a user
export const getMeasurementsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const measurements = await Measurement.find({ userId }).sort({
      createdAt: 1,
    });
    res.json(measurements);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Add new measurement set for user
export const addMeasurement = async (req, res) => {
  try {
    const userId = req.params.userId;
    const data = req.body;

    // Check month provided
    if (!data.month) {
      return res.status(400).json({ message: "Month is required" });
    }

    // Prevent duplicate month for user
    const exists = await Measurement.findOne({ userId, month: data.month });
    if (exists) {
      return res
        .status(400)
        .json({ message: "Measurement for this month already exists" });
    }

    const newMeasurement = new Measurement({ userId, ...data });
    await newMeasurement.save();

    res.status(201).json(newMeasurement);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update measurement set for user and month
export const updateMeasurement = async (req, res) => {
  try {
    const { userId, measurementId } = req.params;
    const data = req.body;

    const measurement = await Measurement.findOne({
      _id: measurementId,
      userId,
    });
    if (!measurement) {
      return res.status(404).json({ message: "Measurement not found" });
    }

    Object.assign(measurement, data);
    await measurement.save();

    res.json(measurement);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const getLatestMeasurementProgress = async (req, res) => {
  const { userId } = req.params;

  try {
    const measurements = await Measurement.find({ userId }).sort({ month: 1 }); // chronological

    if (!measurements.length) {
      return res.status(404).json({ message: "No measurements found." });
    }

    const latest = measurements.reduce((latest, current) =>
      current.month > latest.month ? current : latest
    );

    const progressData = measurements.map((m) => ({
      date: m.month.toISOString().split("T")[0],
      weight: m.weight || 0,
      chest: m.chest || 0,
      waist: m.waist || 0,
      thighs: m.thighs || 0,
      calves: m.calves || 0,
      shoulders: m.shoulders || 0,
      forearms: m.forearms || 0,
      neck: m.neck || 0,
      hips: m.hips || 0,
      height: m.height || 0,
      arms: m.arm || 0,
    }));

    res.json({
      latest: {
        weight: latest.weight,
        chest: latest.chest,
        waist: latest.waist,
        thighs: latest.thighs,
        calves: latest.calves,
        shoulders: latest.shoulders,
        forearms: latest.forearms,
        neck: latest.neck,
        hips: latest.hips,
        height: latest.height,
        arms: latest.arm,
      },
      progressData,
      lastUpdated: latest.month.toISOString().split("T")[0],
      totalMeasurements: measurements.length,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMeasurementProgressAnalytics = async (req, res) => {
  const userId = req.params.userId;

  try {
    const measurements = await Measurement.find({ userId }).sort({ month: 1 });

    if (!measurements.length) {
      return res.status(404).json({ message: "No measurements found." });
    }

    const progressData = measurements.map((m) => ({
      date: m.month, // e.g. "2023-01"
      weight: m.weight || 0,
      chest: m.chest || 0,
      waist: m.waist || 0,
      hips: m.hips || 0,
      thighs: m.thighs || 0,
      arms: m.arm || 0,
      shoulders: m.shoulders || 0,
      forearms: m.forearms || 0,
      calves: m.calves || 0,
      neck: m.neck || 0,
    }));

    res.json({ progressData });
  } catch (err) {
    console.error("Analytics Fetch Error:", err);
    res
      .status(500)
      .json({ message: "Server error while fetching progress analytics." });
  }
};
