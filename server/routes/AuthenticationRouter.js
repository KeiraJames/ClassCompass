import express from 'express';
const router = express.Router()

router.post('/signup', (req,res)=>{
    res.status(200).send('Signup Router');
})
router.post('/login', (req,res)=>{
    res.status(200).send('Login Router');
})
router.post('/logout', (req,res)=>{
    res.status(200).send('Login Router');
})

export default router;