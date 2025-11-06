import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const screenWidth = Dimensions.get('window').width;

const Kpopidols = ({
                       name,
                       description,
                       image1,
                       pickerOptions = [],
                       selectedValue,
                       onValueChange
                   }) => (
    <View style={styles.card}>
        <Image source={image1} style={{ width: screenWidth - 40, height: 250 }} resizeMode="cover" />
        <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{name}</Text>
            <Text style={styles.cardDesc}>{description}</Text>
            <Picker
                selectedValue={selectedValue}
                onValueChange={onValueChange}
                style={styles.picker}
            >
                <Picker.Item label="Pick one..." value={null} />
                {pickerOptions.map((opt, i) => (
                    <Picker.Item label={opt} value={opt} key={i} />
                ))}
            </Picker>
        </View>
    </View>
);

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#aee1cb',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        elevation: 4,
        marginBottom: 20,
        overflow: 'hidden',
    },
    cardContent: {
        padding: 12,
        alignItems: 'center',
    },
    cardTitle: {
        fontWeight: 'bold',
        fontSize: 18,
        marginTop: 8,
    },
    cardDesc: {
        fontSize: 14,
        color: '#555',
        textAlign: 'center',
        marginTop: 4,
        marginBottom: 8,
    },
    picker: {
        backgroundColor: '#998bbd',
        width: '100%',
        borderRadius: 8,
        marginVertical: 8,
    }
});

export default Kpopidols;

