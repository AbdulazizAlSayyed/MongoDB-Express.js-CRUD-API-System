const router = require('express').Router();
const ctrl   = require('../controllers/matchController');

router.post('/',      ctrl.createMatch);
router.get('/',       ctrl.getAllMatches);
router.get('/:id',    ctrl.getMatchById);
router.put('/:id',    ctrl.updateMatch);
router.delete('/:id', ctrl.deleteMatch);

module.exports = router;