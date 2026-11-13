const macroAlmoco = {
    proteina: '45g',
    carboidrato: '60g',
    gordura: '15g'
};

for (const [macro, quantidade] of Object.entries(macroAlmoco)) {
    console.log(`${macro.toUpperCase()} ${quantidade}`)
}