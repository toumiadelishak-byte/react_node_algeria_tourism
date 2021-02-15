const router = require('express').Router();

const WILAYAS = [
  { code:'16', nom:'Alger',       region:'Centre' },
  { code:'31', nom:'Oran',        region:'Ouest'  },
  { code:'25', nom:'Constantine', region:'Est'    },
  { code:'06', nom:'Béjaïa',      region:'Est'    },
  { code:'09', nom:'Blida',       region:'Centre' },
  { code:'23', nom:'Annaba',      region:'Est'    },
  { code:'18', nom:'Jijel',       region:'Est'    },
  { code:'01', nom:'Adrar',       region:'Sud'    },
  { code:'11', nom:'Tamanrasset', region:'Sud'    },
  { code:'03', nom:'Laghouat',    region:'Sud'    },
];

router.get('/', (req, res) => res.json(WILAYAS));
router.get('/:code', (req, res) => {
  const w = WILAYAS.find(x => x.code === req.params.code);
  w ? res.json(w) : res.status(404).json({ message: 'Wilaya non trouvée' });
});

module.exports = router;
