import { validateMnemonic } from "bip39";
import { HDNodeWallet, Mnemonic } from "ethers";

export function deriveEthWallet(mnemonic:string,index:number){

    if(!mnemonic||mnemonic.length===0){
        throw new Error("Mnemonic is required to derive wallet");}

    if(!validateMnemonic(mnemonic)){    
        throw new Error("Invalid mnemonic");
    }

    //derive wallet using ethers.js
    const m = Mnemonic.fromPhrase(mnemonic);
    const hd = HDNodeWallet.fromMnemonic(m);
    const path = `m/44'/60'/0'/0/${index}`
    const derivedChild = hd.derivePath(path);

    console.log(derivedChild);
    


    return {
        address: derivedChild.address,
        privateKey: derivedChild.privateKey
    }


}