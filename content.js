// Contenido: Geografía e Historia, 2º ESO. Cada término: [palabra, definición].
(function (root) {
  const CONTENT = {
    maps: typeof module !== 'undefined' ? require('./maps.js') : root.MAPS,
    topics: [
      { id: 'andalus', title: 'Al-Ándalus', reward: { img: 'knight', title: 'Caballero de la Orden', alt: 'Caballero medieval con cota de malla y capa roja' } },
      { id: 'feudal', title: 'La Europa feudal', reward: { img: 'emperor', title: 'Emperador del Sacro Imperio', alt: 'Emperador medieval con corona y manto' } }
    ],
    missions: [
      {
        id: 'm1', topic: 'andalus', place: 'Guadalete', title: 'La llegada', years: '622–756',
        maps: ['p800'],
        mapqs: [
          ['p800', '¿Dónde resisten los cristianos que dan origen a un reino?', 'En las montañas del norte', ['En el valle del Guadalquivir', 'En la costa de Levante'], 'El reino de Asturias nace tras la cordillera Cantábrica.']
        ],
        terms: [
          ['Hégira', 'Marcha de Mahoma de La Meca a Medina; con ella empieza el calendario musulmán.'],
          ['Corán', 'Libro sagrado del islam.'],
          ['Califa', 'Máxima autoridad política y religiosa de los musulmanes, sucesor de Mahoma.'],
          ['Emir', 'Gobernador de un territorio, con poder político y militar.'],
          ['Mezquita', 'Edificio donde rezan los musulmanes.'],
          ['Al-Ándalus', 'Nombre de la península ibérica bajo dominio musulmán.']
        ],
        events: [
          { year: 622, text: 'Hégira: Mahoma se traslada a Medina', why: 'La Hégira (622) marca el año 1 del calendario musulmán.' },
          { year: 632, text: 'Muerte de Mahoma', why: 'Tras su muerte en 632 gobiernan los califas.' },
          { year: 711, text: 'Batalla de Guadalete', why: 'En 711 Tariq derrota al rey visigodo Rodrigo.' },
          { year: 756, text: 'Abderramán I crea el emirato independiente', why: 'En 756 Córdoba deja de depender políticamente del califa.' }
        ],
        plots: [
          {
            event: '711 · Conquista de la península',
            causes: ['Luchas entre los visigodos por el trono', 'Expansión del islam por el norte de África'],
            consequences: ['Nace al-Ándalus, gobernado al principio por un emir dependiente de Damasco', 'Algunos cristianos resisten en las montañas del norte'],
            false: ['Cae el Imperio romano de Occidente', 'Empiezan las cruzadas a Jerusalén'],
            why: 'La división de los visigodos facilitó una conquista muy rápida.'
          },
          {
            event: '756 · Emirato independiente de Córdoba',
            causes: ['Los abasíes toman el poder y acaban con casi toda la familia omeya', 'Abderramán I, un omeya superviviente, llega a al-Ándalus'],
            consequences: ['Córdoba deja de obedecer políticamente al califa abasí', 'El emir todavía reconoce al califa como jefe religioso'],
            false: ['Nace la religión islámica', 'Desaparecen los reinos cristianos del norte'],
            why: 'Independencia política sí; religiosa todavía no.'
          }
        ]
      },
      {
        id: 'm2', topic: 'andalus', place: 'Córdoba', title: 'El Califato de Córdoba', years: '929–1031',
        maps: ['p1000'],
        mapqs: [
          ['p1000', '¿Qué Estado ocupa la mayor parte de la península?', 'Califato de Córdoba', ['Reino de León', 'Reino de Pamplona'], 'Hacia el año 1000 el califato domina el centro y el sur.']
        ],
        terms: [
          ['Califato', 'Estado gobernado por un califa.'],
          ['Medina', 'Ciudad musulmana; también su centro rodeado de murallas.'],
          ['Zoco', 'Mercado de la ciudad musulmana.'],
          ['Mezquita aljama', 'Mezquita principal de la ciudad, donde se reza los viernes.'],
          ['Alcazaba', 'Recinto fortificado que defiende la ciudad.'],
          ['Aceifa', 'Expedición militar de verano contra los reinos cristianos.']
        ],
        events: [
          { year: 929, text: 'Abderramán III se proclama califa', why: 'En 929 nace el Califato de Córdoba.' },
          { year: 936, text: 'Comienza la construcción de Medina Azahara', why: 'Medina Azahara, ciudad palacio de Abderramán III, se empieza en 936.' },
          { year: 1002, text: 'Muerte de Almanzor', why: 'Almanzor, jefe militar famoso por sus aceifas, muere en 1002.' },
          { year: 1031, text: 'Fin del califato', why: 'En 1031 desaparece el califato y quedan las taifas.' }
        ],
        plots: [
          {
            event: '929 · Se proclama el Califato',
            causes: ['Abderramán III ha vencido las rebeliones internas', 'Quiere hacer frente al califato fatimí del norte de África'],
            consequences: ['El gobernante de Córdoba es también jefe religioso', 'Al-Ándalus vive su época de mayor esplendor'],
            false: ['Los musulmanes cruzan por primera vez el Estrecho', 'Al-Ándalus se divide en taifas'],
            why: 'Con el califato, Córdoba es independiente también en lo religioso.'
          },
          {
            event: '1031 · Cae el Califato',
            causes: ['Luchas por el poder después de la muerte de Almanzor y de su hijo', 'Enfrentamientos entre los grupos de la sociedad andalusí'],
            consequences: ['Al-Ándalus se divide en reinos de taifas', 'Los reinos cristianos se hacen más fuertes y cobran parias'],
            false: ['Se construye Medina Azahara', 'Abderramán I llega a la península'],
            why: 'La guerra civil rompió el Estado en muchos reinos pequeños.'
          }
        ]
      },
      {
        id: 'm3', topic: 'andalus', place: 'Toledo', title: 'De las taifas a Granada', years: '1085–1492',
        maps: ['p1300'],
        mapqs: [
          ['p1300', '¿Qué territorio musulmán queda en la península?', 'Reino nazarí de Granada', ['Califato de Córdoba', 'Reino de Navarra'], 'Desde mediados del siglo XIII solo queda Granada.']
        ],
        terms: [
          ['Taifa', 'Cada uno de los pequeños reinos en que se dividió al-Ándalus.'],
          ['Parias', 'Tributos que las taifas pagaban a los reyes cristianos a cambio de paz.'],
          ['Repoblación', 'Ocupación y poblamiento de las tierras conquistadas por los cristianos.'],
          ['Almorávides', 'Pueblo del norte de África que llegó en 1086 en ayuda de las taifas.'],
          ['Nazarí', 'Dinastía que gobernó el último reino musulmán, el de Granada.'],
          ['Alhambra', 'Ciudad palacio de los sultanes de Granada.']
        ],
        events: [
          { year: 1085, text: 'Alfonso VI conquista Toledo', why: 'Toledo cae en 1085 y las taifas piden ayuda.' },
          { year: 1086, text: 'Llegan los almorávides', why: 'Los almorávides llegan en 1086, un año después de la caída de Toledo.' },
          { year: 1212, text: 'Batalla de las Navas de Tolosa', why: 'En 1212 los cristianos derrotan a los almohades.' },
          { year: 1492, text: 'Conquista de Granada', why: 'En 1492 Boabdil entrega Granada a los Reyes Católicos.' }
        ],
        plots: [
          {
            event: '1212 · Las Navas de Tolosa',
            causes: ['Varios reinos cristianos se unen contra los almohades', 'El papa apoya la campaña como una cruzada'],
            consequences: ['Los cristianos avanzan por el valle del Guadalquivir', 'Con el tiempo solo resiste el reino nazarí de Granada'],
            false: ['Alfonso VI conquista Toledo', 'Se proclama el Califato de Córdoba'],
            why: 'La derrota almohade abrió el camino hacia el sur.'
          },
          {
            event: '1492 · Conquista de Granada',
            causes: ['Los Reyes Católicos unen sus fuerzas para terminar la conquista', 'Disputas dentro de la familia real nazarí'],
            consequences: ['Termina el poder musulmán en la península', 'Boabdil entrega la ciudad y se marcha'],
            false: ['Llegan los almorávides', 'Al-Ándalus se divide en taifas por primera vez'],
            why: 'La unión cristiana y la división nazarí decidieron la guerra.'
          }
        ]
      },
      {
        id: 'm4', topic: 'feudal', place: 'Aquisgrán', title: 'De Carlomagno al Sacro Imperio', years: '800–1122',
        maps: ['verdun', 'europa1000'],
        mapqs: [
          ['verdun', '¿Quién recibió Francia Oriental en el reparto?', 'Luis el Germánico', ['Carlos el Calvo', 'Lotario'], 'Carlos el Calvo recibió el oeste y Lotario la franja central.'],
          ['europa1000', '¿Qué territorios formaban sobre todo el Sacro Imperio?', 'Alemania e Italia', ['Francia e Inglaterra', 'Grecia y Hungría'], 'El Sacro Imperio unía tierras alemanas y buena parte de Italia.']
        ],
        terms: [
          ['Imperio carolingio', 'Estado creado por Carlomagno en gran parte de Europa occidental.'],
          ['Condado', 'Territorio del Imperio carolingio gobernado por un conde.'],
          ['Marca', 'Territorio fronterizo y militar que defendía el Imperio carolingio.'],
          ['Sacro Imperio Romano Germánico', 'Imperio nacido con Otón I, formado sobre todo por territorios de Alemania e Italia.'],
          ['Príncipe elector', 'Gran señor o arzobispo con derecho a elegir al rey del Sacro Imperio.'],
          ['Querella de las investiduras', 'Conflicto entre el papa y el emperador por el nombramiento de los obispos.']
        ],
        events: [
          { year: 800, text: 'Carlomagno es coronado emperador', why: 'El papa León III coronó a Carlomagno en Roma en la Navidad del 800.' },
          { year: 843, text: 'Tratado de Verdún', why: 'En 843 los nietos de Carlomagno se reparten el Imperio.' },
          { year: 962, text: 'Otón I es coronado emperador', why: 'Con Otón I nace en 962 el Sacro Imperio.' },
          { year: 1077, text: 'Enrique IV pide perdón al papa en Canossa', why: 'El emperador, excomulgado, pidió perdón a Gregorio VII en 1077.' },
          { year: 1122, text: 'Concordato de Worms', why: 'El Concordato de Worms (1122) cierra la querella de las investiduras.' }
        ],
        plots: [
          {
            event: '843 · El Imperio carolingio se divide',
            causes: ['Muere Ludovico Pío, hijo de Carlomagno', 'Sus hijos se disputan la herencia'],
            consequences: ['El Imperio se reparte en tres reinos', 'El poder de los reyes se debilita frente a los nobles'],
            false: ['Otón I es coronado emperador antes del reparto', 'Cae el Imperio romano de Occidente'],
            why: 'El reparto entre hermanos rompió la unidad conseguida por Carlomagno.'
          },
          {
            event: '1075–1122 · Querella de las investiduras',
            causes: ['Los emperadores nombraban a los obispos', 'El papa Gregorio VII quiere que solo la Iglesia los nombre'],
            consequences: ['El papa y el emperador se enfrentan durante décadas', 'El Concordato de Worms reparte las funciones'],
            false: ['El Imperio carolingio se divide en tres', 'Carlomagno es coronado emperador'],
            why: 'La disputa era por saber quién mandaba: el papa o el emperador.'
          }
        ]
      },
      {
        id: 'm5', topic: 'feudal', place: 'Normandía', title: 'El feudalismo', years: 'siglos IX–XI',
        terms: [
          ['Feudo', 'Tierra u otro bien que un señor entrega a un vasallo a cambio de sus servicios.'],
          ['Vasallo', 'Noble que jura fidelidad y ayuda a un señor más poderoso.'],
          ['Homenaje', 'Ceremonia en la que el vasallo se arrodilla y jura fidelidad a su señor.'],
          ['Investidura', 'Acto en el que el señor entrega el feudo a su vasallo.'],
          ['Reserva', 'Parte del señorío que el señor explota directamente.'],
          ['Manso', 'Parcela que cultiva una familia campesina a cambio de rentas y trabajo.']
        ],
        events: [
          { year: 814, text: 'Muerte de Carlomagno', why: 'Tras su muerte en 814 el poder real se va debilitando.' },
          { year: 911, text: 'Los vikingos reciben Normandía', why: 'En 911 el rey de Francia cede Normandía al jefe vikingo Rollón.' },
          { year: 955, text: 'Otón I vence a los húngaros', why: 'La victoria de Lechfeld (955) frenó a los húngaros.' },
          { year: 1066, text: 'Los normandos conquistan Inglaterra', why: 'Guillermo de Normandía venció en Hastings en 1066.' }
        ],
        plots: [
          {
            event: 'Siglos IX–X · Nace el feudalismo',
            causes: ['Invasiones de vikingos, húngaros y musulmanes', 'Los reyes no pueden defender todo su territorio'],
            consequences: ['Los reyes entregan feudos a nobles a cambio de fidelidad y ayuda militar', 'Los campesinos buscan la protección de un señor'],
            false: ['Surgen las fábricas y los obreros', 'Se descubre América'],
            why: 'La inseguridad hizo que el poder se repartiera entre los señores.'
          },
          {
            event: 'El contrato de vasallaje',
            causes: ['El señor necesita guerreros fieles', 'El vasallo quiere tierras para mantenerse'],
            consequences: ['El vasallo debe ayuda militar y consejo', 'El señor debe protección y entrega un feudo'],
            false: ['El vasallo se convierte en siervo campesino', 'El rey desaparece de todos los reinos'],
            why: 'Era un pacto entre nobles, con obligaciones para las dos partes.'
          }
        ]
      },
      {
        id: 'm6', topic: 'feudal', place: 'Cluny', title: 'Los estamentos', years: '910–1348',
        terms: [
          ['Estamento', 'Grupo social con derechos y obligaciones propios, al que se pertenece normalmente por nacimiento.'],
          ['Privilegiados', 'La nobleza y el clero, que tenían ventajas como no pagar la mayoría de impuestos.'],
          ['Clero', 'Estamento formado por las personas dedicadas a la Iglesia.'],
          ['Siervo', 'Campesino que no es libre y no puede abandonar la tierra del señor.'],
          ['Diezmo', 'Impuesto de la décima parte de la cosecha que se pagaba a la Iglesia.'],
          ['Monasterio', 'Lugar donde viven en comunidad monjes o monjas siguiendo una regla.']
        ],
        events: [
          { year: 910, text: 'Se funda el monasterio de Cluny', why: 'Cluny (910) encabezó una gran reforma de los monasterios.' },
          { year: 1096, text: 'Comienza la Primera Cruzada', why: 'El papa la convocó en 1095 y los ejércitos partieron en 1096.' },
          { year: 1215, text: 'Carta Magna en Inglaterra', why: 'En 1215 los nobles obligaron al rey Juan a respetar sus derechos.' },
          { year: 1348, text: 'La peste negra se extiende por Europa', why: 'Desde 1348 la peste causó una enorme mortandad.' }
        ],
        plots: [
          {
            event: 'La sociedad estamental',
            causes: ['La Iglesia enseña que Dios repartió las funciones: rezar, combatir y trabajar', 'La nobleza controla las tierras y las armas'],
            consequences: ['Nobleza y clero disfrutan de privilegios', 'Los campesinos mantienen a los demás con su trabajo y sus rentas'],
            false: ['Todas las personas son iguales ante la ley', 'Cualquier campesino puede hacerse noble fácilmente'],
            why: 'Cada estamento tenía una función y no todos tenían los mismos derechos.'
          },
          {
            event: 'Siglos XI–XIII · Crece la agricultura',
            causes: ['Mejoras como el arado de vertedera y la rotación trienal', 'Hay menos invasiones'],
            consequences: ['Aumenta la población', 'Crece el comercio y renacen las ciudades'],
            false: ['La peste negra reduce mucho la población', 'Desaparece la Iglesia'],
            why: 'Más cosechas permitieron alimentar a más gente y comerciar.'
          }
        ]
      }
    ]
  };
  if (typeof module !== 'undefined') module.exports = CONTENT;
  else root.CONTENT = CONTENT;
})(this);
