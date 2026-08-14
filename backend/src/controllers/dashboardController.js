import Appointment from "../models/Appointment.js";
export async function dashboard(req, res, next) {
  try {
    // Populate relationships here so the dashboard remains a single authenticated request.
    await req.user.populate("savedDoctors");
    const appointments = await Appointment.find({
      userId: req.user._id,
      status: "confirmed",
    })
      .populate("doctorId")
      .sort({ createdAt: -1 });
    res.json({
      success: true,
      data: {
        user: {
          id: req.user._id,
          name: req.user.name,
          initials: req.user.name
            .split(" ")
            .map((n) => n[0])
            .join(""),
          firstName: req.user.name.split(" ")[0],
        },
        savedDoctors: req.user.savedDoctors,
        appointments,
        activity: req.user.activity,
      },
    });
  } catch (e) {
    next(e);
  }
}
