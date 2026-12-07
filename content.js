// Contenido: Geografía e Historia, 2º ESO. Cada término: [palabra, definición].
(function (root) {
  const CONTENT = {
    missions: [
      {
        id: 'm1', place: 'Guadalete', title: 'La llegada', years: '622–756',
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
        id: 'm2', place: 'Córdoba', title: 'El Califato de Córdoba', years: '929–1031',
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
        id: 'm3', place: 'Toledo', title: 'De las taifas a Granada', years: '1085–1492',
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
      }
    ]
  };
  if (typeof module !== 'undefined') module.exports = CONTENT;
  else root.CONTENT = CONTENT;
})(this);
