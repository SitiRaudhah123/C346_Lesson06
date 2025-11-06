import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Image, Button, Alert, Text } from 'react-native';
import Kpopidols from './components/Kpopidols';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const questions = [
    {
        name: "Kpop Idol 1",
        description: "Hint: From former Source Music and Hybe Entertainment",
        image: require('./img/gfriend.jpg'),
        options: ["Gfriend", "Twice", "BlackPink"],
        answer: "Gfriend"
    },
    {
        name: "Kpop Idol 2",
        description: "Hint: BlackLabel Entertainment",
        image: require('./img/meovv.jpg'),
        options: ["BabyMonster", "Meovv", "AllDayProject"],
        answer: "Meovv"
    },
    {
        name: "Kpop Idol 3",
        description: "Hint: JYP Entertainment",
        image: require('./img/nmixx.jpg'),
        options: ["NewJeans", "Aespa", "NMIXX"],
        answer: "NMIXX"
    },
    {
        name: "Kpop Idol 4",
        description: "Hint: BPM Entertainment",
        image: require('./img/viviz.jpg'),
        options: ["VIVIZ", "BadVillian", "IVE"],
        answer: "VIVIZ"
    },
    {
        name: "Kpop Idol 5",
        description: "Hint: AtArea Entertainment",
        image: require('./img/yuju.jpg'),
        options: ["Chung Ha", "Yuju", "IU"],
        answer: "Yuju"
    }
];

export default function App() {
    const [answers, setAnswers] = useState(Array(questions.length).fill(null));

    const handleAnswerChange = (index, value) => {
        const updated = [...answers];
        updated[index] = value;
        setAnswers(updated);
    };

    const handleSubmit = () => {
        let score = 0;
        for (let i = 0; i < questions.length; i++) {
            if (answers[i] === questions[i].answer) {
                score++;
            }
        }
        let feedback;
        if (score === questions.length) feedback = "Well done!";
        else if (score === 0) feedback = "You can do better next time.";
        else feedback = `You have ${score} correct answers!`;
        Alert.alert('Quiz Result', feedback);
    };

    return (
        <View style={styles.container}>
            <Image source={require('./img/banner.jpg')} style={styles.banner} />
            <View style={styles.titleArea}>
                <FontAwesome6 name="user" size={36} color="#B23B23" />
                <Text style={styles.titleText}>Guess the KPOP Idols</Text>
            </View>
            <ScrollView style={styles.scroll}>
                {questions.map((q, i) => (
                    <Kpopidols
                        key={i}
                        name={q.name}
                        description={q.description}
                        image1={q.image}
                        pickerOptions={q.options}
                        selectedValue={answers[i]}
                        onValueChange={(val) => handleAnswerChange(i, val)}
                    />
                ))}
                <View style={styles.buttonArea}>
                    <Button title="Submit Answers" onPress={handleSubmit} />
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e4b413',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
    },
    banner: {
        width: '100%',
        height: 120,
        resizeMode: 'cover',
        marginBottom: 8,
    },
    titleArea: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    titleText: {
        fontSize: 24,
        fontWeight: 'bold',
        marginLeft: 10,
        color: '#B23B23'
    },
    scroll: {
        marginTop: 8,
        width: '100%',
        paddingHorizontal: 20,
        backgroundColor: '#e4b413',
    },
    buttonArea: {
        marginVertical: 24,
        alignItems: 'center'
    }
});





