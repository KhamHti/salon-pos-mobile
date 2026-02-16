import React, { createContext, useContext, useMemo, useState } from 'react';
import { Modal, Pressable as RNPressable, StyleSheet, Text, TextInput, View } from 'react-native';

type SelectContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  selectedValue?: string;
  onValueChange?: (value: string) => void;
};

const SelectContext = createContext<SelectContextValue | null>(null);

type SelectProps = {
  selectedValue?: string;
  onValueChange?: (value: string) => void;
  children?: React.ReactNode;
};

function useSelectContext() {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error('Select components must be used inside <Select>');
  }
  return context;
}

const Select = ({ selectedValue, onValueChange, children }: SelectProps) => {
  const [open, setOpen] = useState(false);

  const value = useMemo(
    () => ({ open, setOpen, selectedValue, onValueChange }),
    [open, selectedValue, onValueChange],
  );

  return <SelectContext.Provider value={value}>{children}</SelectContext.Provider>;
};

type SelectTriggerProps = React.ComponentProps<typeof RNPressable>;
const SelectTrigger = ({ children, style, ...props }: SelectTriggerProps) => {
  const { setOpen } = useSelectContext();
  const resolvedStyle = typeof style === 'function' ? style({ pressed: false }) : style;
  return (
    <RNPressable
      {...props}
      onPress={(event) => {
        props.onPress?.(event);
        setOpen(true);
      }}
      style={[styles.trigger, resolvedStyle]}
    >
      {children}
    </RNPressable>
  );
};

type SelectInputProps = React.ComponentProps<typeof TextInput>;
const SelectInput = ({ style, editable = false, ...props }: SelectInputProps) => {
  const { selectedValue } = useSelectContext();
  return <TextInput {...props} value={selectedValue} editable={editable} style={[styles.input, style]} />;
};

type SelectIconProps = React.ComponentProps<typeof View> & {
  as?: React.ElementType;
};
const SelectIcon = ({ as: AsComp, ...props }: SelectIconProps) => {
  if (AsComp) {
    return <AsComp {...props} />;
  }
  return <View {...props} />;
};

type SelectPortalProps = {
  children?: React.ReactNode;
};
const SelectPortal = ({ children }: SelectPortalProps) => {
  const { open, setOpen } = useSelectContext();
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
      <View style={styles.portalRoot}>{children}</View>
    </Modal>
  );
};

type SelectBackdropProps = React.ComponentProps<typeof RNPressable>;
const SelectBackdrop = ({ style, ...props }: SelectBackdropProps) => {
  const { setOpen } = useSelectContext();
  const resolvedStyle = typeof style === 'function' ? style({ pressed: false }) : style;
  return (
    <RNPressable
      {...props}
      onPress={(event) => {
        props.onPress?.(event);
        setOpen(false);
      }}
      style={[styles.backdrop, resolvedStyle]}
    />
  );
};

type SelectContentProps = React.ComponentProps<typeof View>;
const SelectContent = ({ style, ...props }: SelectContentProps) => {
  return <View {...props} style={[styles.content, style]} />;
};

type SelectItemProps = {
  label: string;
  value: string;
};
const SelectItem = ({ label, value }: SelectItemProps) => {
  const { onValueChange, setOpen } = useSelectContext();
  return (
    <RNPressable
      style={styles.item}
      onPress={() => {
        onValueChange?.(value);
        setOpen(false);
      }}
    >
      <Text style={styles.itemLabel}>{label}</Text>
    </RNPressable>
  );
};

const SelectScrollView = View;
const SelectVirtualizedList = View;
const SelectFlatList = View;
const SelectSectionList = View;
const SelectSectionHeaderText = TextInput;

const styles = StyleSheet.create({
  trigger: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    minHeight: 40,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    color: '#0f172a',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  portalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    maxHeight: '70%',
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 12,
  },
  item: {
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  itemLabel: {
    color: '#0f172a',
  },
});

export {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectItem,
  SelectScrollView,
  SelectVirtualizedList,
  SelectFlatList,
  SelectSectionList,
  SelectSectionHeaderText,
};
