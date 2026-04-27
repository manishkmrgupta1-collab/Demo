import Link from "next/link";

export default function Page() {
 
return(
<div>
  <h1>Home Page 🚀</h1>;
  <Link href="/about">Go to About</Link>
 <Link href="/contact">Go to Contact</Link> 
 <Link href="/dashboard/setting">Go to Setting</Link>
  </div>
)
 
  
}