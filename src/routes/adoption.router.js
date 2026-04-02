import { Router } from 'express';
import {
    getAllAdoptions,
    getAdoption,
    createAdoption,
    deleteAdoption
} from '../controllers/adoption.controller.js';

const router = Router();

router.get('/', getAllAdoptions);
router.get('/:aid', getAdoption);
router.post('/:uid/:pid', createAdoption);
router.delete('/:aid', deleteAdoption);

export default router;