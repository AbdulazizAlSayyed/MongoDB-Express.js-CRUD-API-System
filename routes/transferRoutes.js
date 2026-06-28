const router = require('express').Router();
const ctrl   = require('../controllers/transferController');

router.post('/',      ctrl.createTransfer);
router.get('/',       ctrl.getAllTransfers);
router.get('/:id',    ctrl.getTransferById);
router.put('/:id',    ctrl.updateTransfer);
router.delete('/:id', ctrl.deleteTransfer);

module.exports = router;