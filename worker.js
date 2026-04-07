const {Worker} =  require('bullmq')

const sendEmail = ()=> new Promise((res, req) => setTimeout(()=> res(),3000))

const worker = new Worker('sendEmail',async(email)=>{
   console.log(`Email Recieved Id: ${email.id}`);
   console.log(email.name);
   console.log('Processing Message');
   await sendEmail();
   console.log(`Email Sent! :-
    Email : ${email.data.email}
    Subject : ${email.data.subject}
    Message : ${email.data.message}
    `);
    
},{
    connection:{
        host: '127.0.0.1',
        port: '6379'
    },
    concurrency: 5
})

worker.on('completed', job => {
  console.log(`✅ Completed: ${job.id}`);
});

worker.on('failed', (job, err) => {
  console.log(`❌ Failed: ${job.id}`, err.message);
});