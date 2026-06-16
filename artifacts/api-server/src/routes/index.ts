import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import usersRouter from "./users";
import parkingRouter from "./parking";
import vehiclesRouter from "./vehicles";
import bookingsRouter from "./bookings";
import paymentsRouter from "./payments";
import membershipsRouter from "./memberships";
import reviewsRouter from "./reviews";
import miscRouter from "./misc";
import analyticsRouter from "./analytics";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(usersRouter);
router.use(parkingRouter);
router.use(vehiclesRouter);
router.use(bookingsRouter);
router.use(paymentsRouter);
router.use(membershipsRouter);
router.use(reviewsRouter);
router.use(miscRouter);
router.use(analyticsRouter);

export default router;
