const bibliotecaService = require('./biblioteca.service')


test('Verificar se o nome do livro está vazio', function() {
    const resultado = bibliotecaService.criarLivro("", "Lucas", 2020, "Drama");
    expect(resultado).toBe("Erro: Nome é obrigatório!");
});

test('Verificar se o autor do livro está vazio', function() {
    const resultado = bibliotecaService.criarLivro("O Livro", "", 2020, "Drama");
    expect(resultado).toBe("Erro: Autor é obrigatório!");
});

test('Verificar se o ano publicação do livro está vazio', function() {
    const resultado = bibliotecaService.criarLivro("O Livro", "Lucas", null, "Drama");
    expect(resultado).toBe("Erro: Ano de publicação é obrigatório!");
});

test('Verificar se o livro está sendo criado com sucesso', function() {
    const resultado = bibliotecaService.criarLivro("O Livro", "Lucas", 2020, "Drama");
    expect(resultado.nome).toBe("O Livro");
    expect(resultado.autor).toBe("Lucas");
    expect(resultado.ano_publicacao).toBe(2020);
    expect(resultado.categoria).toBe("Drama");
});




test('Verificar se a busca por nome está retornando erro', function() {
    const resultado = bibliotecaService.buscarLivroPorNome("");
    expect(resultado).toBe("Erro: Título é obrigatório para busca");
});

test('Verificar se o título do livro está vazio e retornando erro', function() {
    const resultado = bibliotecaService.criarLivro("", "Lucas", 2020, "Drama");
    expect(resultado).toBe("Erro: Nome é obrigatório!");
});

test('Verificar se a busca por categoria está retornando erro', function() {
    const resultado = bibliotecaService.buscarLivroPorCategoria("");
    expect(resultado).toBe("Erro: Categoria é obrigatória para busca");
});


test('Verificar se está retornando os livros criados com sucesso', function() {
    bibliotecaService.criarLivro("O Livro", "Lucas", 2020, "Drama");
    const resultado = bibliotecaService.buscarLivroPorCategoria("Drama");
    expect(resultado[0].nome).toBe("O Livro");
});


