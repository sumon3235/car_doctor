import dbConnect from "@/lib/dbConnect";
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcrypt"
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";


export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  // Configure one or more authentication providers
  providers: [
  CredentialsProvider({
    // The name to display in the sign in form (e.g. 'Sign in with...')
    name: 'Credentials',
    // The credentials is used to generate a suitable form on the sign in page.
    // You can specify whatever fields you are expecting to be submitted.
    // e.g. domain, username, password, 2FA token, etc.
    // You can pass any HTML attribute to the <input> tag through the object.
    credentials: {
      email: { label: "Username", type: "text", placeholder: "Enter Email" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials, req) {
      console.log(credentials)
      const {email, password} = credentials;
      const usersCollection = dbConnect('users');
      const user = await usersCollection.findOne({email})
      if(!user) return null
      const isPasswordOK = await bcrypt.compare(password, user.password)

      if (!isPasswordOK) {
          return null;
        }
      // Return null if user data could not be retrieved
      return user
    }
  }),
   GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET
  }),
  GitHubProvider({
    clientId: process.env.GITHUB_ID,
    clientSecret: process.env.GITHUB_SECRET
  })
],
pages: {
  signIn:"/login"
},
callbacks: {
    async signIn({ user, account,}) {
        if(account.provider === 'google' || account.provider === 'github') {
          const  {email, name} = user
          
          if (!email) {
              return false; 
          }
          
          try {
              const usersCollection = dbConnect('users');
              const existingUser = await usersCollection.findOne({email});
              if(!existingUser) {
                  await usersCollection.insertOne({
                  name: name,
                 email: email,
                provider: account.provider,
                  })
              } 
              return true
          }catch(error) {
              return false
          }
        }
    return true
  }
  
}
}