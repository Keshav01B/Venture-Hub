import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "MarketPlace" });

//Inngest Function to save user data to a database
const syncUserCreation=inngest.createFunction(

    { id: "sync-user-from-clerk" },
    { event: "clerk/user.created" },
    async ({ event }) => {
     const{data}=event
     //Check if user already exists in the database
     const user=await prisma.user.findFirst({
        where:{id:data.id}
     })
     if(user){
        //Update user data if it exists
        await prisma.user.update({
            where:{id:data.id},
            data:{
                email:data?.email_address[0]?.email_address,
                name:data?.first_name+" "+data?.last_name,
                image:data?.image.url,

            }
        })
        return;

     }
     await prisma.user.create({
        data:{
            email: data?.email_address[0]?.email_address,
            name:data?.first_name +" "+data?.last_name,
            image:data?.image_url,
        }
     })
    },
  );
  //Inngest Function to delete user from database
  const syncUserDeletion=inngest.createFunction(

    { id: "delete-user-from-clerk" },
    { event: "clerk/user.deleted" },
    async ({ event }) => {
     const{data}=event
     
     const listings = await prisma.listing.findMany({
        where:{ownerId:data.id}

     })
     const chats=await prisma.chat.findMany({
        where:{OR:[{ownerId:data.id},{chatUserId:data.id}]}
     })
     const transactions=await prisma.transaction.findMany({
        where:{ownerId:data.id}
     })
     if(listings.length===0 && chat.length===0 && transactions.length===0){
        await prisma.user.delete({where:{id: data.id}})
     }
     else{
        await prisma.listing.updateMany({
            where:{ownerId:data.id},
            data:{status:"inactive"}

        })
     }
    },
  );
  const syncUserUpdation=inngest.createFunction(

    { id: "sync-user-from-clerk" },
    { event: "clerk/user.created" },
    async ({ event }) => {
     const{data}=event
     
     
     
     await prisma.user.update({
        where:{id:data.id},
        data:{
            email: data?.email_address[0]?.email_address,
            name:data?.first_name +" "+data?.last_name,
            image:data?.image_url,
        }
     })
    },
  );
  
  

  

// Create an empty array where we'll export future Inngest functions
export const functions = [
    syncUserCreation,
    syncUserDeletion,
    syncUserUpdation
];