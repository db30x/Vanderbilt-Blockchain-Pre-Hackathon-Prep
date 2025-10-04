import { client } from './client'
import contractAbi from '../abi.json'

const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!

// Read from contract
export async function readMessage() {
  const data = await client.readContract({
    address: contractAddress,
    abi: contractAbi,
    functionName: 'getMessage',
  })
  console.log("✨ Contract says:", data)
  return data
}



