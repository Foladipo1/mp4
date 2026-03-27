"use server"

import {JsonBinResponse} from "@/types/Affliates";

const API_KEY= process.env.API_KEY?.trim() as string;

export async function fetchData()
{
 if (!API_KEY){
     throw new Error("Missing API key");
 }
}

const res = await fetch("https://api.jsonbin.io/v3/b/69c6c22db7ec241ddcadd567");

const data = await res.json();



