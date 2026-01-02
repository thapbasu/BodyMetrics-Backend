import express from 'express';
import {
    getMeasurementsByUser,
    addMeasurement,
    updateMeasurement,
    getLatestMeasurementProgress, getMeasurementProgressAnalytics
} from '../controllers/measurementController.js';

const router = express.Router();

// GET all measurements of a user
router.get('/:userId', getMeasurementsByUser);

router.get('/progress/:userId', getLatestMeasurementProgress);

// POST add a new measurement set for user
router.post('/:userId', addMeasurement);

// PUT update a measurement set by id for a user
router.put('/:userId/:measurementId', updateMeasurement);

router.get('/progress/:userId', getMeasurementProgressAnalytics);


export default router;
