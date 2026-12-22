import { FlatList } from 'react-native';
import { Heading, VStack } from 'native-base';

import { Size } from './Size';

type Props = {
  onSelect: (value: string) => void;
  selected: string;
}

export function Sizes({ onSelect, selected }: Props) {

  return (
    <VStack my={8}>
      <Heading fontFamily="heading" fontSize="md" color="gray.200" mb={3}>
        Tamanhos
      </Heading>

      <FlatList
        data={['35', '36', '37', '38', '39', '40', '41']}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <Size
            size={item}
            isActive={selected === item}
            onPress={() => onSelect(item)}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 32 }}
        style={{ maxHeight: 40, minHeight: 40 }}
      />
    </VStack>
  );
}