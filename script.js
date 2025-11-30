const formularioDeCliente = document.getElementById('formulario_de_cliente');

async function cadastrarCliente(){    
    const linkAPIClientes = `http://localhost:8080/api/clientes/`;
    const formDataCliente = new FormData(formularioDeCliente);
    const dadosBrutosCliente = Object.fromEntries(formDataCliente);
    
    if(!senhaValida()) return;
    
    try{
        const dadosCliente = {
        nomeCompleto: dadosBrutosCliente.nome_cliente,
        email: dadosBrutosCliente.email_cliente,
        telefone : dadosBrutosCliente.telefone_cliente,
        cpf: dadosBrutosCliente.cpf_cliente,
        endereco:{
            cep: dadosBrutosCliente.cep_endereco,
            rua: dadosBrutosCliente.rua_endereco,
            cidade: dadosBrutosCliente.cidade_endereco,
            estado: dadosBrutosCliente.estado_endereco
        },
        username: dadosBrutosCliente.username,
        password: dadosBrutosCliente.password
    }

        const response = await fetch(linkAPIClientes, {
            headers:{
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify(dadosCliente)
        });
            
            if(response.ok){
                const resultado = await response.text();
                console.log("Sucesso: ", resultado);
                alert("Cadastrado com sucesso")
            }else{
                console.log("Erro na requisição: ", response.status);
            }
        }catch(err){
            console.log(err);
        }
};
function senhaValida(){
    const senhaRecebida = document.getElementById('password').value;
    const senhaDeConfirmacao = document.getElementById('confirm_password').value;
    const padraoSenha = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

    if(senhaRecebida === senhaDeConfirmacao && padraoSenha.test(senhaRecebida)){
      return true;
    }
    alert("A senha precisa ter pelo menor 8 caracteres, dentre eles lettas e numeros!");
    return false;
                                                                                                                        
}

formularioDeCliente.addEventListener('submit', function(event){
    event.preventDefault();
    cadastrarCliente();
})
const formularioDeProduto = document.getElementById('formulario_de_produto');

async function cadastrarProduto(){
    const linkAPIProdutos = "http://localhost:8080/api/lanches/";

    const formDataProduto = new FormData(formularioDeProduto);
    const dadosBrutosProduto = Object.fromEntries(formDataProduto);

    try{
        const dadosProduto = {
            nome : dadosBrutosProduto.nome_produto,
            descricao: dadosBrutosProduto.descricao_produto,
            preco: parseFloat(dadosBrutosProduto.preco_produto),
            tipoDeLanche: dadosBrutosProduto.tipo_lanche,
            tempoDePreparoEmMinutos: parseInt(dadosBrutosProduto.tempo_preparo_produto)
        }
        const response_produto = await fetch(linkAPIProdutos,{
            headers:{
                "Content-type": "application/json", 
            },
            method: "POST",
            body: JSON.stringify(dadosProduto)})

            if(response_produto.ok){
                const resultado_produto = (await response_produto).text();
                console.log("Sucesso "+resultado_produto);
                alert("Produto criado com sucesso")
            }else{
                console.log("Erro na requisição"+ (await response_produto).status);
            }
    }catch(err){
        console.log(err);
    }
}
if(formularioDeProduto){
formularioDeProduto.addEventListener("submit", function(event){
    event.preventDefault();
    cadastrarProduto();
    }
)}




