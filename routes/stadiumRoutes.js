const router = require('express').Router();
const ctrl   = require('../controllers/stadiumController');

router.post('/',    ctrl.createStadium);
router.get('/',     ctrl.getAllStadiums);
router.get('/:id',  ctrl.getStadiumById);
router.put('/:id',  ctrl.updateStadium);
router.delete('/:id', ctrl.deleteStadium);

module.exports = router;