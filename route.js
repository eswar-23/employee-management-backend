const express=require('express');
const router=express.Router();
const employeeController=require('./controllers/employeeController');
const likecontroller=require('./controllers/likecontroller');
const taskcontroller=require('./controllers/taskcontroller');

router.post('/create',employeeController.upload, employeeController.empSave);

router.get('/find',employeeController.empFind);
router.get('/findOne/:id',employeeController.empFindById);
router.post('/update/:id',employeeController.upload,employeeController.empUpdateById);
router.post('/delete/:id',employeeController.empDeleteById);
router.post('/like',likecontroller.likeSave);
router.get('/likerid/:id',likecontroller.likeFind);
router.post('/unlike/:id',likecontroller.unLike);
router.post('/login',employeeController.login);
router.post('/taskreg',taskcontroller.taskSave);
router.post('/taskupd/:id',taskcontroller.taskUpdate);
router.post('/taskdel/:id',taskcontroller.taskDelete);
router.get('/taskFind',taskcontroller.taskFind);
router.get('/taskFindOne/:id',taskcontroller.taskFindOne);
router.post('/activate/:id',employeeController.activate);
router.post('/deactivate/:id',employeeController.deactivate);



module.exports=router;