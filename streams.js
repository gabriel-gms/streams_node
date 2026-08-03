// Conceito de stream -> não é necessário baixar um arquivo inteiro para processá-lo
// O node roda em stream
// sequências de dados processadas em pedaços ao longo do tempo, divididas principalmente em 
// fluxos de Entrada/Saída (E/S) e fluxos de dados funcionais.
// Eles evitam que o computador precise carregar arquivos ou 
// listas gigantescas inteiras na memória de uma só vez.

// Readable -> lê o arquivo
// Writable -> escreve o arquivo
// Transform -> transforma o arquivo
import { Readable, Writable, Transform } from "node:stream";

// classe inverte o sinal do número
class InverseNumberStream extends Transform {
    _transform(chunk, encoding, callback){
        const transformed = Number(chunk.toString()) * -1
        callback(null, Buffer.from(String(transformed)))
    }
}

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

// classe pega o valor da classe anterior e multiplica por 10
class MultiplayByTenStream extends Writable{
    // chunk -> pedaço do arquivo que chega em Buffer
    // encoding -> codificação do arquivo
    // callback -> função que é chamada quando o arquivo é escrito
    _write(chunk, encoding, callback){
        console.log(Number(chunk.toString()) * 10)
        callback()
    }
}

// pipe -> conecta a stream de entrada com a stream de saída
new OneToHundredStream().pipe(new InverseNumberStream()).pipe(new MultiplayByTenStream())
