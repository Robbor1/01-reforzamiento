/* Fase 1: Entender el uso de promesas. */
// Crear una instancia de un objeto a partir de una función constructora.
const myPromise = new Promise<number>((resolve, reject) => {
    setTimeout(() => {
        //! Yo quiero mi dinero!!
        // resolve(100);
        reject('Mi amigo se perdió')
    }, 2000); // 2 segundos
});

myPromise
    .then((myMoney) => {
        console.log(`Tengo mi dinero ${myMoney}`);
    })
    .catch ((reason) => {
        console.log(reason);
    })
    .finally(() => {
        console.log('Pues a seguir con la vida');
    })