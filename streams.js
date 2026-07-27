// Conceito de stream -> não é necessário baixar um arquivo inteiro para processá-lo
// O node roda em stream
// sequências de dados processadas em pedaços ao longo do tempo, divididas principalmente em 
// fluxos de Entrada/Saída (E/S) e fluxos de dados funcionais.
// Eles evitam que o computador precise carregar arquivos ou 
// listas gigantescas inteiras na memória de uma só vez.

import { Readable, Writable } from "node:stream";

// classe conta de um a cem
class OneToHundredStream extends Readable {
    index = 1;
    
    _read(){
        const i = this.index++

        setTimeout(()=>{
            if(i > 100){
                this.push(null)
            } else {
                const buff = Buffer.from(String(i))
                this.push(buff)
            }
        }, 1000)
    }
}

class MultiplayByTenStream extends Writable{
    _write(chunk, encoding, callback){
        console.log(Number(chunk.toString()) * 10)
        callback()
    }
}

new OneToHundredStream().pipe(new MultiplayByTenStream())