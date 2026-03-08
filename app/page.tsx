import type { Metadata } from "next";
import HomeClient from "./components/homeClient";
export const metadata: Metadata = {
  title: "My Chat App",
  description: "My forst chat application",
};
export default function Home() {
  
  return (
   
      <main>
       <HomeClient/>
      </main>
 
  );
}
