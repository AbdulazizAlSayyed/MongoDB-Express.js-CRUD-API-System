const router = require('express').Router();
const ctrl   = require('../controllers/clubController');

router.post('/',      ctrl.createClub);
router.get('/',       ctrl.getAllClubs);
router.get('/:id',    ctrl.getClubById);
router.put('/:id',    ctrl.updateClub);
router.delete('/:id', ctrl.deleteClub);

module.exports = router;