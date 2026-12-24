window.MascarasMedidas = {
    aplicar(inputIds) {
        inputIds.forEach(id => {
            const input = document.getElementById(id)
            const inputMask = IMask(input, {
                mask: '000cm',
                lazy: true
            })

            input.addEventListener('blur', () => {
                const digits = inputMask.unmaskedValue
                if (digits) {
                    inputMask.value = digits.padStart(3, '0')
                }
            })
        })
    }
}
