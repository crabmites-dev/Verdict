import express from 'express';
import { 
    createCategorie, 
    updateCategorie,
    deleteCategorie,
    getCategoriesByEvents, 
    createCandidate, 
    updateCandidate,
    deleteCandidate,
    getCandidateByEvent,
    getJuryEvaluationBoard,
    submitBulkRatings,
    inviteJurorToEvent,
    getEventJurors,
    removeJurorFromEvent
} from '../controllers/juryController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';
import { createCriterion, updateCriterion, deleteCriterion, getCriteriaByCategorie, submitJuryRating } from '../controllers/ratingController.js';

const router = express.Router();

// Gestion des Jurés Accrédités par Scrutin (Admin only)
router.post('/events/:eventId/invite-juror', protect, authorize('admin'), inviteJurorToEvent);
router.get('/events/:eventId/jurors', protect, authorize('admin'), getEventJurors);
router.delete('/events/:eventId/jurors/:userId', protect, authorize('admin'), removeJurorFromEvent);

// Configuration par l'Admin
router.post('/categories', protect, authorize('admin'), createCategorie);
router.put('/categories/:categoryId', protect, authorize('admin'), updateCategorie);
router.delete('/categories/:categoryId', protect, authorize('admin'), deleteCategorie);

router.post('/candidates', protect, authorize('admin'), createCandidate);
router.put('/candidates/:candidateId', protect, authorize('admin'), updateCandidate);
router.delete('/candidates/:candidateId', protect, authorize('admin'), deleteCandidate);

router.get('/categories/event/:eventId', protect, getCategoriesByEvents);
router.get('/candidates/event/:eventId', protect, getCandidateByEvent);

router.post('/criteria', protect, authorize('admin'), createCriterion);
router.put('/criteria/:criterionId', protect, authorize('admin'), updateCriterion);
router.delete('/criteria/:criterionId', protect, authorize('admin'), deleteCriterion);
router.get('/criteria/category/:categoryId', protect, getCriteriaByCategorie);

// Espace d'Évaluation du Jury
router.get('/evaluation-board/:eventId', protect, authorize('jury', 'admin'), getJuryEvaluationBoard);
router.post('/ratings', protect, authorize('jury', 'admin'), submitJuryRating);
router.post('/bulk-ratings', protect, authorize('jury', 'admin'), submitBulkRatings);

export default router;