
import {Github,Linkedin} from 'lucide-brands'
import {Mail} from 'lucide-react'

    export const personal={
    name:'DIVYA SANMUGAVEL',
    logoText:'<Divya/>',
    initials:"DS",
    role:'Fullstack Developer',
    email:'sakthidivya098@gmail.com',
   // phone:'+91 98765 43210', // Dummy contact number — update with your actual number
    location:'Coimbatore, Tamil Nadu, India',
    resumeUrl:'/Resume.pdf',
    photo:'/images/portfoliopic.png' ,
    availabileForWork:true
    }
// Navbar links — add / remove / reorder freely, no component edits needed
    export const navLinks=[
        {id:1,label:"Home",url:"#home"},
        {id:2,label:"Experience",url:"#experience"},
        {id:3,label:"Projects",url:"#projects"},
        {id:4,label:"Skills & Certs" ,url:"#skills"},
        {id:5,label:"Contact",url:"#contact"}
    ]

// Socials — `icon` holds the lucide component itself

    export const socialLinks=[
            {id:'github',label:'GitHub',url:'https://github.com/DivyaSanmugavel',icon:Github},
            {id:'linkedin',label:'Linkedin',url:'https://www.linkedin.com/in/divya-s-7a1264250/',icon:Linkedin},
            { id: 'mail',     label: 'Email', url: `mailto:${personal.email}`,   icon: Mail },
    ]

