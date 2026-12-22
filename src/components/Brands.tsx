import { FlatList } from 'react-native';

import { Brand } from './Brand';
import { BRANDS } from '../data/brands';

type Props = {
  onSelect: (value: string) => void;
  selected: string;
}

export function Brands({ onSelect, selected }: Props) {

  return (
    <FlatList
      data={BRANDS}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <Brand
          image={item.image}
          isActive={selected === item.name}
          onPress={() => onSelect(item.name)}
        />
      )}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 32 }}
      style={{ marginTop: 40, maxHeight: 40, minHeight: 40 }}
    />
  );
}