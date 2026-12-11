const myPromises = new Promise<number>((resolve, reject) => {
    setTimeout(() => {
        //! Yo quiero mi dinero !!
        // resolve(100);
        reject('Mi amigo se perdio')
    }, 2000) // 2 segundos
})

myPromises.then((myMoney) => {
    console.log(`Tengo mi dinero de regreso ${myMoney}`)
}).catch( reason => {
    console.warn(reason)
}).finally(() => {
    console.log('Pues a seguir con la vida')
})