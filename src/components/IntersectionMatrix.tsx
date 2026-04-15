import React, { useMemo } from "react";

const Top5MatrixOuvidoria = ({ rawData }) => {
  // Configuração de cores expandida
  const colorPalette = {
    Saúde: "bg-red-600",
    "Obras e Serviços Públicos": "bg-blue-600",
    "Segurança Pública": "bg-slate-900",
    "Meio Ambiente": "bg-emerald-500",
    Agricultura: "bg-amber-500",
    Educação: "bg-fuchsia-600",
    "Vigilância Sanitária": "bg-orange-600",
    "Controle de Zoonoses": "bg-pink-500",
    "Inova Ambiental (Coleta de Lixo Domiciliar)": "bg-cyan-500",
    "Assistência Social e Direitos Humanos": "bg-violet-600",
    Transporte: "bg-yellow-400",
    Cultura: "bg-indigo-400",
    Turismo: "bg-lime-500",
    "Fazenda / Finanças": "bg-gray-500",
    Administração: "bg-zinc-700",
    Planejamento: "bg-teal-600",
  };

  const processed = useMemo(() => {
    if (!rawData || !Array.isArray(rawData) || rawData.length === 0) {
      return { dataMatrix: {}, tipos: [], assuntos: [], orgaos: [] };
    }

    // 1. Contagem para definir o TOP 5
    const contagemAssuntos = {};
    rawData.forEach((item) => {
      const ass = item.Assunto?.trim();
      if (ass) contagemAssuntos[ass] = (contagemAssuntos[ass] || 0) + 1;
    });

    const top5Nomes = Object.entries(contagemAssuntos)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map((entry) => entry[0]);

    const matrix = {};
    const tiposSet = new Set();
    const orgaosFiltradosSet = new Set();
    const OUTROS = "OUTROS ASSUNTOS (AGRUPADOS)";

    rawData.forEach((item) => {
      const tipo = item.Tipo?.trim();
      const orgao = item.OrgaoResponsavel?.trim();
      const assuntoOriginal = item.Assunto?.trim();

      if (!tipo || !assuntoOriginal) return;

      const eTop5 = top5Nomes.includes(assuntoOriginal);
      const assuntoAlvo = eTop5 ? assuntoOriginal : OUTROS;

      tiposSet.add(tipo);

      // SÓ ADICIONA NA LEGENDA SE o órgão estiver presente nos dados que vamos exibir
      if (orgao && (eTop5 || assuntoAlvo === OUTROS)) {
        orgaosFiltradosSet.add(orgao);
      }

      const chave = `${tipo}|${assuntoAlvo}`;
      if (!matrix[chave]) {
        matrix[chave] = { quantidade: 0, orgao: orgao };
      }
      matrix[chave].quantidade += 1;
    });

    return {
      dataMatrix: matrix,
      tipos: Array.from(tiposSet).sort(),
      assuntos: [...top5Nomes, OUTROS],
      orgaos: Array.from(orgaosFiltradosSet).sort(),
    };
  }, [rawData]);

  const getBubbleSize = (count) => {
    if (count >= 100) return "h-16 w-16 text-sm";
    if (count >= 50) return "h-12 w-12 text-xs";
    if (count >= 10) return "h-9 w-9 text-[10px]";
    return "h-6 w-6 text-[8px]";
  };

  if (!rawData || rawData.length === 0) return null;

  return (
    <div className="flex flex-col gap-6 w-full h-screen bg-white p-6">
      {/* CABEÇALHO */}
      <div className="flex justify-between items-end border-b-8 border-gray-900 pb-4">
        <div>
          <h1 className="text-xl font-black text-gray-900 uppercase italic leading-none tracking-tighter">
            Matriz Top 5 Demandas
          </h1>
          <p className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-[0.2em]">
            Cruzamento de Tipologia e Estrutura Responsável
          </p>
        </div>
      </div>

      {/* TABELA DE INTERSEÇÃO */}
      <div className="flex-1 border-x-8 border-b-8 border-gray-900 rounded-b-2xl overflow-hidden shadow-2xl flex flex-col bg-white">
        <div className="overflow-auto grow">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="p-6 border-r-4 border-gray-800 bg-gray-900 sticky left-0 top-0 z-50 min-w-[380px] text-left">
                  <span className="text-xs font-black uppercase text-white-400">
                    Ranking de Assunto
                  </span>
                </th>
                {processed.tipos.map((tipo) => (
                  <th
                    key={tipo}
                    className="p-4 border-r border-gray-800 text-[10px] font-black uppercase tracking-widest sticky top-0 bg-gray-900 z-30"
                  >
                    {tipo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-4 divide-gray-100">
              {processed.assuntos.map((assunto, index) => (
                <tr
                  key={assunto}
                  className="group hover:bg-slate-50 transition-colors"
                >
                  <td
                    className={`p-6 border-r-4 border-gray-300 sticky left-0 z-20 font-black text-xs uppercase group-hover:bg-white transition-colors
                    ${assunto.includes("OUTROS") ? "bg-gray-100 text-gray-400 italic" : "bg-white text-gray-900"}`}
                  >
                    <span className="inline-block w-8 text-blue-600 font-black italic">
                      {assunto.includes("OUTROS") ? "—" : `#${index + 1}`}
                    </span>
                    {assunto}
                  </td>

                  {processed.tipos.map((tipo) => {
                    const cell = processed.dataMatrix[`${tipo}|${assunto}`];
                    const count = cell?.quantidade || 0;
                    const orgao = cell?.orgao;

                    return (
                      <td
                        key={`${tipo}-${assunto}`}
                        className="p-2 border-r border-gray-100 h-28 text-center"
                      >
                        <div className="flex items-center justify-center w-full h-full">
                          {count > 0 && (
                            <div
                              className={`
                                ${getBubbleSize(count)} 
                                ${colorPalette[orgao] || "bg-slate-400"} 
                                rounded-full shadow-xl flex items-center justify-center 
                                text-white font-black transform transition-all hover:scale-150 hover:z-50
                              `}
                              title={`${orgao}: ${count}`}
                            >
                              {count}
                            </div>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Top5MatrixOuvidoria;
