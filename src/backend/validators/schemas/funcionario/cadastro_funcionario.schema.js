const {z} = require("zod")

const cadastroFuncionarioSchema = z.object({
    cliente_id:z.int({error:"Empresa Inválida."}).positive({error:"Empresa Inválida."}),
    nome:z.string().min(2,"Nome Muito Pequeno!").max(100),
    telefone:z.string().min(10,{error:"Telefone Inválido!"}).max(11, {error:"Telefone Inválido!"}).optional()
}).superRefine((data,ctx)=>{
    const validar_telefone = /^[0-9()-\s]+$/
    if(data.telefone){
        const numero_telefone = (data.telefone).replace(/\D/g, '')
        if(!validar_telefone.test(numero_telefone)){
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message:"Telefone Inválido!",
                path:['telefone']
            })
        }
    }
})

module.exports = { cadastroFuncionarioSchema }