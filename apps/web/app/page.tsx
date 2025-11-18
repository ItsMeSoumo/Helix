"use client";

import { SignInButton, UserButton } from "@clerk/nextjs";
import {useQuery, useMutation, Authenticated, Unauthenticated} from "convex/react";
import { api } from "@workspace/backend/_generated/api";
import { Button } from "@workspace/ui/components/button";


export default function Page() {
  const users = useQuery(api.users.getMany);
  const addUser = useMutation(api.users.add);
  return (
    <>  
    <Authenticated>
    <div className="flex flex-col items-center justify-center min-h-svh">
      <p>app/web</p>
      <UserButton />
      <Button onClick={() => addUser()}>Add</Button>
      <div className="flex flex-col gap-2">
       {JSON.stringify(users, null, 2)}
      </div>
   
    </div>
    </Authenticated>
    <Unauthenticated> 
      <div className="flex flex-col items-center justify-center min-h-svh">
        <SignInButton>
        <p>must be signed inb</p>
        </SignInButton>
      </div>
    </Unauthenticated>
    </>
  )
}
