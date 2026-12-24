const {QueryTypes} = require('sequelize')
const {NotFoundException, ConflictException} = require("../exceptions")

class ClienteService{
    constructor(clienteModel,sequelize){
        this.clienteModel = clienteModel
        this.sequelize = sequelize
    }

    async listar_todos(){
        const cliente = await this.clienteModel.findAll()
        return cliente
    }

    async listarClientesPorTipo(tipo){
        const clientes = await this.clienteModel.findAll({where:{'tipo_cliente':tipo}})
        return clientes
    }

    async buscarCliente(parametro){
        let cliente = ''
        const parametroString = toString(parametro)
        if(parametroString.includes('.') && parametroString.includes('-')){
            cliente = await this.clienteModel.findOne({where:{'cpf':parametroString}})     
        }else{
            cliente = await this.clienteModel.findOne({where:{'id':parametro}})
            if(!cliente){
                throw new NotFoundException('Cliente não encontrado!')
            }
        }
        
        return cliente
    }

    async cadastrar(Dados){
        if(Dados.cpf){
            let cpfregister = await this.clienteModel.findOne({where:{'cpf':Dados.cpf}})
            if(cpfregister){
                throw new ConflictException('Cpf ja cadastrado!')
            }
        }

        if(Dados.nome_empresa && Dados.tipo_cliente == 'empresa'){
            const mesma_empresa = await this.clienteModel.findOne({
                where:{
                    nome_empresa:Dados.nome_empresa,
                    tipo_cliente:"empresa"
                }
            })
            if(mesma_empresa){
                throw new ConflictException("Empresa Já Cadastrada Com O Mesmo Nome!")
            }
        }
        return  this.clienteModel.create({
                    nome:Dados.nome,
                    telefone: Dados.telefone,
                    cpf: Dados.cpf,
                    nome_empresa: Dados.nome_empresa,
                    tipo_cliente: Dados.tipo_cliente
                })
    }

    async editar(Dados){
        const busca_cliente = await this.buscarCliente(Dados.cliente_id)
        if(!busca_cliente){
            throw new NotFoundException('Cliente não encontrado')
        }
        let quantidade_iguais = 0
        for(let fields of Object.keys(Dados)){
            if(busca_cliente[fields] == Dados[fields]){
                quantidade_iguais+=1
            }
        }
        if(quantidade_iguais == 5){
            return
        }
        if(Dados.cpf){
            let cpfregister = await this.clienteModel.findOne({where:{'cpf':Dados.cpf}})
            if(cpfregister && cpfregister.id != Dados.cliente_id){
                throw new ConflictException('Cpf ja cadastrado!')
            }
        }
        return busca_cliente.update({
                nome:Dados.nome,
                telefone: Dados.telefone,
                cpf: Dados.cpf,
                nome_empresa: Dados.nome_empresa,
                tipo_cliente: Dados.tipo_cliente
            })
    }

    async deletar(idcliente){
        const busca_cliente = await this.buscarCliente(idcliente)
        if(!busca_cliente){
            throw new NotFoundException('Cliente não encontrado!')
        }
        return await busca_cliente.destroy()
    }

    async detalhes(id){
        const cliente = await this.sequelize.query(`
            SELECT
                c.id,
                c.nome,
                c.telefone,
                c.cpf,
                c.nome_empresa,
                c.tipo_cliente,
                COUNT(p.id) AS quantidade_pedidos
            FROM pedidos p
            RIGHT JOIN clientes c ON p.cliente_id = c.id
            WHERE c.id = :id;
        `,{
            replacements:{id:id},
            type: QueryTypes.SELECT,
            plain: true
        })
        
        if(!cliente || !cliente.id){
            throw new NotFoundException('Cliente não encontrado!')
        }
        return cliente
    }
}

module.exports = ClienteService