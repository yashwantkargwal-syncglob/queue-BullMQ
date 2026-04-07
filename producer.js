const  {Queue} = require('bullmq')

const notificationQueue = new Queue('sendEmail', {connection:{
    host : '127.0.0.1',
    port : '6379'
}});

async function email ({user , email : {email , subject , message} }) {
    const result = await notificationQueue.add(`send email to ${user}`, { email, subject,message})

    console.log("RESULT :-",result.id, result.name)
}

const data = [
    {
        user : "Yashwant",
        email: {
            email : "yashwant@gmail.com",
            subject: "welcome message",
            message: "Hello Yashwant, Welcome to our website"
        }
    },
    {
        user : "Ravi",
        email: {
            email : "ravi@gmail.com",
            subject: "welcome message",
            message: "Hello Ravi, Welcome to our website"
        }
    },
    {
        user : "Karan",
        email: {
            email : "karan@gmail.com",
            subject: "welcome message",
            message: "Hello Karan, Welcome to our website"
        }
    },
    {
        user : "Komal",
        email: {
            email : "komal@gmail.com",
            subject: "welcome message",
            message: "Hello Komal, Welcome to our website"
        }
    }
]

data.forEach(user => {
    email(user)
});