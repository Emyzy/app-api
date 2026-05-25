import { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Modal
} from 'react-native';

export default function App() {
  const [pokemon, setPokemon] = useState('');
  const [data, setData] = useState<any>(null);

  const [modalVisible, setModalVisible] =
    useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<any>(null);

  const scrollRef = useRef<ScrollView>(null);

  const categorias = [
    {
      titulo: '🔥 Pokémons de Fogo',
      pokemons: [
        'charmander',
        'charmeleon',
        'charizard',
        'vulpix',
        'ninetales',
        'growlithe',
        'arcanine',
        'flareon'
      ]
    },

    {
      titulo: '💧 Pokémons de Água',
      pokemons: [
        'squirtle',
        'wartortle',
        'blastoise',
        'psyduck',
        'golduck',
        'magikarp',
        'gyarados',
        'lapras',
        'vaporeon'
      ]
    },

    {
      titulo: '🌿 Pokémons de Planta',
      pokemons: [
        'bulbasaur',
        'ivysaur',
        'venusaur',
        'oddish',
        'gloom',
        'vileplume',
        'bellsprout',
        'victreebel'
      ]
    },

    {
      titulo: '⚡ Pokémons Elétricos',
      pokemons: [
        'pikachu',
        'raichu',
        'electabuzz',
        'jolteon',
        'ampharos',
        'luxray'
      ]
    },

    {
      titulo: '👻 Pokémons Fantasma',
      pokemons: [
        'gastly',
        'haunter',
        'gengar',
        'mismagius',
        'banette'
      ]
    },

    {
      titulo: '🐉 Pokémons Dragão',
      pokemons: [
        'dratini',
        'dragonair',
        'dragonite',
        'salamence',
        'garchomp',
        'rayquaza'
      ]
    },

    {
      titulo: '🧠 Pokémons Psíquicos',
      pokemons: [
        'abra',
        'kadabra',
        'alakazam',
        'mew',
        'mewtwo',
        'espeon'
      ]
    },

    {
      titulo: '🥊 Pokémons Lutadores',
      pokemons: [
        'machop',
        'machoke',
        'machamp',
        'hitmonlee',
        'lucario'
      ]
    },

    {
      titulo: '❄️ Pokémons de Gelo',
      pokemons: [
        'glaceon',
        'articuno',
        'sneasel',
        'spheal'
      ]
    },

    {
      titulo: '🧚 Pokémons Fada',
      pokemons: [
        'clefairy',
        'clefable',
        'togepi',
        'sylveon'
      ]
    }
  ];

  async function buscarPokemon(nome: string) {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`
      );

      const json = await response.json();

      setData(json);
      setPokemon(nome);

      scrollRef.current?.scrollTo({
        y: 0,
        animated: true
      });

      setModalVisible(false);
    } catch (error) {
      alert('Pokémon não encontrado');
    }
  }

  function abrirCategoria(categoria: any) {
    setSelectedCategory(categoria);
    setModalVisible(true);
  }

  function getPokemonType(nome: string) {
    const tipos: any = {
      pikachu: '⚡ Elétrico',
      charizard: '🔥 Fogo',
      blastoise: '💧 Água',
      venusaur: '🌿 Planta',
      gengar: '👻 Fantasma',
      dragonite: '🐉 Dragão',
      mewtwo: '🧠 Psíquico',
      lucario: '🥊 Lutador',
      glaceon: '❄️ Gelo',
      sylveon: '🧚 Fada'
    };

    return tipos[nome] || 'Pokémon';
  }

  function renderPokemonCard(nome: string) {
    return (
      <TouchableOpacity
        key={nome}
        style={styles.typeCard}
        onPress={() => buscarPokemon(nome)}
      >
        <Image
          source={{
            uri: `https://img.pokemondb.net/sprites/home/normal/${nome}.png`
          }}
          style={styles.typeImage}
        />

        <Text style={styles.typeText}>
          {nome}
        </Text>

        <Text style={styles.pokemonType}>
          {getPokemonType(nome)}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <>
      <ScrollView
        ref={scrollRef}
        style={styles.container}
      >
        <Text style={styles.title}>
          Pokédex
        </Text>

        <Text style={styles.subtitle}>
          Explore o universo Pokémon
        </Text>

        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>
            🔍
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Buscar Pokémon"
            placeholderTextColor="#94a3b8"
            value={pokemon}
            onChangeText={setPokemon}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => buscarPokemon(pokemon)}
        >
          <Text style={styles.buttonText}>
            Buscar Pokémon
          </Text>
        </TouchableOpacity>

        {data && (
          <View style={styles.card}>
            <Image
              source={{
                uri: data.sprites.other[
                  'official-artwork'
                ].front_default
              }}
              style={styles.image}
            />

            <Text style={styles.name}>
              {data.name}
            </Text>

            <Text style={styles.info}>
              Número: #{data.id}
            </Text>

            <Text style={styles.info}>
              Tipo: {data.types[0].type.name}
            </Text>

            <Text style={styles.info}>
              Peso: {data.weight}
            </Text>

            <Text style={styles.info}>
              Altura: {data.height}
            </Text>

            <Text style={styles.info}>
              Experiência:
              {' '}
              {data.base_experience}
            </Text>

            <Text style={styles.statsTitle}>
              Habilidades
            </Text>

            {data.abilities.map((item: any) => (
              <Text
                key={item.ability.name}
                style={styles.ability}
              >
                • {item.ability.name}
              </Text>
            ))}

            <Text style={styles.statsTitle}>
              Stats
            </Text>

            {data.stats.map((item: any) => (
              <View
                key={item.stat.name}
                style={styles.statBox}
              >
                <Text style={styles.statName}>
                  {item.stat.name}
                </Text>

                <Text style={styles.statValue}>
                  {item.base_stat}
                </Text>
              </View>
            ))}
          </View>
        )}

        {categorias.map((categoria) => (
          <View key={categoria.titulo}>
            <View style={styles.categoryHeader}>
              <Text style={styles.sectionTitle}>
                {categoria.titulo}
              </Text>

              <TouchableOpacity
                onPress={() =>
                  abrirCategoria(categoria)
                }
              >
                <Text style={styles.verMais}>
                  Ver mais
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {categoria.pokemons
                .slice(0, 5)
                .map(renderPokemonCard)}
            </ScrollView>
          </View>
        ))}
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
      >
        <ScrollView style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {selectedCategory?.titulo}
          </Text>

          <View style={styles.modalGrid}>
            {selectedCategory?.pokemons.map(
              renderPokemonCard
            )}
          </View>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.buttonText}>
              Fechar
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20
  },

  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ffcc00',
    textAlign: 'center',
    marginTop: 40
  },

  subtitle: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 60,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#334155'
  },

  searchIcon: {
    fontSize: 22,
    marginRight: 10
  },

  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16
  },

  button: {
    backgroundColor: '#ff3b30',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18
  },

  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20
  },

  sectionTitle: {
    color: '#ffcc00',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15
  },

  verMais: {
    color: '#38bdf8',
    fontWeight: 'bold',
    fontSize: 16
  },

  typeCard: {
    backgroundColor: '#1e293b',
    padding: 15,
    borderRadius: 20,
    marginRight: 15,
    alignItems: 'center',
    width: 140,
    borderWidth: 2,
    borderColor: '#ffcc00',
    marginBottom: 10
  },

  typeImage: {
    width: 90,
    height: 90
  },

  typeText: {
    color: '#fff',
    marginTop: 10,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    textAlign: 'center'
  },

  pokemonType: {
    color: '#94a3b8',
    marginTop: 5,
    fontSize: 13,
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#1e293b',
    borderRadius: 25,
    padding: 20,
    marginBottom: 30,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffcc00'
  },

  image: {
    width: 220,
    height: 220
  },

  name: {
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginBottom: 15
  },

  info: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 5
  },

  statsTitle: {
    color: '#ffcc00',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10
  },

  ability: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5
  },

  statBox: {
    backgroundColor: '#334155',
    width: '100%',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  statName: {
    color: '#fff',
    textTransform: 'capitalize',
    fontWeight: 'bold'
  },

  statValue: {
    color: '#ffcc00',
    fontWeight: 'bold'
  },

  modalContainer: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20
  },

  modalTitle: {
    color: '#ffcc00',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 30
  },

  modalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  closeButton: {
    backgroundColor: '#ff3b30',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40
  }
});