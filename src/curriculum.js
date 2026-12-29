/* ══ Currículo de la 8258 como datos. RA literales de la guía UMH (es, en). Temas y laboratorios: propuesta pendiente de revisión. ══ */
const CURSO = {codigo: '8258', modulos: [{id: 'A', c: '#A1222B'}, {id: 'B', c: '#1F5673'}, {id: 'C', c: '#6A4C93'}, {id: 'D', c: '#0E7C66'}]};
const RA = raDe([
  ['Reconhecer os ambientes transacionais e decisionais (OLTP vs OLAP).', _('Clasificar una consulta como transaccional o analítica y elegir cómo guardar los datos.', 'Classify a query as transactional or analytical and choose how to store the data.', 'Classificar uma consulta como transacional ou analítica e escolher como guardar os dados.')],
  ['Conhecer o funcionamento e a utilidade de um armazém de dados.', _('Resumir, detallar y filtrar un cubo de datos sin equivocar las medias.', 'Roll up, drill down and filter a data cube without getting the averages wrong.', 'Resumir, detalhar e filtrar um cubo de dados sem errar as médias.')],
  ['Diferenciar entre transações ACID e BASE.', _('Predecir qué pasa cuando dos operaciones coinciden o cuando cae una réplica.', 'Predict what happens when two operations coincide or a replica goes down.', 'Prever o que acontece quando duas operações coincidem ou quando cai uma réplica.')],
  ['Conhecer o paradigma NoSQL e saber implementar soluções NoSQL', _('Elegir familia, clave de reparto y forma del documento según las consultas.', 'Choose family, partition key and document shape according to the queries.', 'Escolher família, chave de partição e forma do documento segundo as consultas.')],
  ['Conhecer os conceitos relacionados com as mudanças de conceito em fluxos de dados.', _('Ajustar una ventana que avise de un cambio sin dar falsas alarmas.', 'Tune a window that warns of a change without false alarms.', 'Ajustar uma janela que avise de uma mudança sem dar falsos alarmes.')],
  ['Identificar fontes de data stream provenientes da internet das coisas e da web.', _('Distinguir un flujo continuo de un fichero que se publica de vez en cuando.', 'Tell a continuous stream from a file published now and then.', 'Distinguir um fluxo contínuo de um ficheiro que se publica de vez em quando.')],
  ['Saber localizar fontes Open Data', _('Comprobar quién publica un dato, cuándo y con qué licencia.', 'Check who publishes the data, when and under which licence.', 'Verificar quem publica um dado, quando e com que licença.')],
  ['Identificar as fontes Open Data segundo o seu tipo de acesso e formas de descarga.', _('Elegir entre descarga, interfaz de programación o lectura de una página.', 'Choose between download, programming interface or reading a page.', 'Escolher entre descarga, interface de programação ou leitura de uma página.')],
  ['Conceber procedimentos para integrar fontes Open Data em problemas de diferentes âmbitos.', _('Unir dos fuentes arreglando claves, formatos y duplicados.', 'Join two sources by fixing keys, formats and duplicates.', 'Unir duas fontes corrigindo chaves, formatos e duplicados.')]
]);
const TEMAS = [
  {id: 'A1', mod: 'A', ra: ['RA3'], t: _('Transacciones', 'Transactions', 'Transações')},
  {id: 'A2', mod: 'A', ra: ['RA1'], t: _('Transaccional y analítico', 'Transactional and analytical', 'Transacional e analítico')},
  {id: 'B1', mod: 'B', ra: ['RA1', 'RA2'], t: _('Almacén y cubo de datos', 'Warehouse and data cube', 'Armazém e cubo de dados')},
  {id: 'C1', mod: 'C', ra: ['RA3', 'RA4'], t: _('Réplicas y consistencia', 'Replicas and consistency', 'Réplicas e consistência')},
  {id: 'C2', mod: 'C', ra: ['RA4'], t: _('Reparto entre nodos', 'Partitioning among nodes', 'Partição entre nós')},
  {id: 'C3', mod: 'C', ra: ['RA4'], t: _('Modelo de documentos', 'Document model', 'Modelo de documentos')},
  {id: 'D1', mod: 'D', ra: ['RA5', 'RA6'], t: _('Flujos y cambios de concepto', 'Streams and concept drift', 'Fluxos e mudanças de conceito')},
  {id: 'D2', mod: 'D', ra: ['RA7', 'RA8', 'RA9'], t: _('Datos abiertos', 'Open data', 'Dados abertos')}
];
const MISIONES = [
  {id: 'acid', hub: _('Transacción', 'Transaction', 'Transação'), ico: 'refresh', c: '#A1222B', temas: ['A1'], t: _('Dos cajeros a la vez', 'Two cash machines at once', 'Dois caixas ao mesmo tempo'), d: _('Decide el orden de los pasos y mira si desaparece dinero.', 'Decide the order of the steps and see whether money disappears.', 'Decida a ordem dos passos e veja se desaparece dinheiro.')},
  {id: 'filas', hub: _('Filas', 'Rows', 'Linhas'), ico: 'grid', c: '#B5452B', temas: ['A2'], t: _('Filas o columnas', 'Rows or columns', 'Linhas ou colunas'), d: _('Los mismos datos, guardados de dos maneras, y cuánto hay que leer.', 'The same data stored in two ways, and how much must be read.', 'Os mesmos dados, guardados de duas maneiras, e quanto é preciso ler.')},
  {id: 'cubo', hub: _('Cubo', 'Cube', 'Cubo'), ico: 'layers', c: '#1F5673', temas: ['B1'], t: _('Gira el cubo de ventas', 'Turn the sales cube', 'Gire o cubo de vendas'), d: _('Resume, detalla y filtra hasta encontrar lo que el total esconde.', 'Roll up, drill down and filter until you find what the total hides.', 'Resuma, detalhe e filtre até encontrar o que o total esconde.')},
  {id: 'quorum', hub: _('Réplicas', 'Replicas', 'Réplicas'), ico: 'copy', c: '#6A4C93', temas: ['C1'], t: _('¿Te leen lo último?', 'Do you read the latest?', 'Leem-lhe o último?'), d: _('Escribe, lee y apaga réplicas para ver cuándo sale un dato viejo.', 'Write, read and switch off replicas to see when old data appears.', 'Escreva, leia e apague réplicas para ver quando sai um dado antigo.')},
  {id: 'reparto', hub: _('Reparto', 'Partition', 'Partição'), ico: 'users', c: '#8A5A00', temas: ['C2'], t: _('Llega un nodo nuevo', 'A new node arrives', 'Chega um nó novo'), d: _('Cuenta cuántas claves se mudan según cómo las repartas.', 'Count how many keys move depending on how you share them.', 'Conte quantas chaves se mudam conforme as reparta.')},
  {id: 'docu', hub: _('Documento', 'Document', 'Documento'), ico: 'doc', c: '#454A5C', temas: ['C3'], t: _('Anidar o separar', 'Embed or separate', 'Aninhar ou separar'), d: _('Elige la forma del documento según lo que se lee y lo que cambia.', 'Choose the document shape according to what is read and what changes.', 'Escolha a forma do documento segundo o que se lê e o que muda.')},
  {id: 'deriva', hub: _('Flujo', 'Stream', 'Fluxo'), ico: 'chart', c: '#0E7C66', temas: ['D1'], t: _('Algo ha cambiado', 'Something has changed', 'Algo mudou'), d: _('Ajusta una alarma que vigila un sensor sin asustar a nadie.', 'Tune an alarm that watches a sensor without scaring anyone.', 'Ajuste um alarme que vigia um sensor sem assustar ninguém.')},
  {id: 'abiertos', hub: _('Abiertos', 'Open data', 'Abertos'), ico: 'globe', c: '#A1572B', temas: ['D2'], t: _('Dos fuentes que no encajan', 'Two sources that do not match', 'Duas fontes que não encaixam'), d: _('Arregla claves, comas y duplicados hasta que se puedan unir.', 'Fix keys, commas and duplicates until they can be joined.', 'Corrija chaves, vírgulas e duplicados até que se possam unir.')}
];
const REFS = [...REFS_BASE,
  {txt: 'Codd, E. F. (1970). A relational model of data for large shared data banks. Communications of the ACM, 13(6), 377–387.', doi: '10.1145/362384.362685'},
  {txt: 'Abadi, D. J., Madden, S. R. & Hachem, N. (2008). Column-stores vs. row-stores. Proceedings of SIGMOD 2008, 967–980.', doi: '10.1145/1376616.1376712'},
  {txt: 'Pritchett, D. (2008). BASE: An Acid alternative. Queue, 6(3), 48–55.', doi: '10.1145/1394127.1394128'},
  {txt: 'DeCandia, G. et al. (2007). Dynamo: Amazon’s highly available key-value store. ACM SIGOPS Operating Systems Review, 41(6), 205–220.', doi: '10.1145/1323293.1294281'},
  {txt: 'Karger, D. et al. (1997). Consistent hashing and random trees. Proceedings of STOC 1997, 654–663.', doi: '10.1145/258533.258660'},
  {txt: 'Gama, J. et al. (2014). A survey on concept drift adaptation. ACM Computing Surveys, 46(4), 1–37.', doi: '10.1145/2523813'},
  {txt: 'Wilkinson, M. D. et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. Scientific Data, 3, 160018.', doi: '10.1038/sdata.2016.18'}];
