let gvar = 10;
function outer()
{
    let lovar=20;
    function inner()
    {
        let bivar = 30;
        // console.log(gvar);10
        // console.log(lovar);20
        // console.log(bivar);30
    }
     console.log(gvar);//10
        console.log(lovar);//20
        console.log(bivar);//rerf error
    inner();
}
 console.log(gvar);//10
        console.log(lovar);//ref error
        console.log(bivar);//ref errorna
outer();