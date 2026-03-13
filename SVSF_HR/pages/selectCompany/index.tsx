import { postUserDetails } from '@/hooks/api/postUserDetails';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from "@react-native-community/netinfo";
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './style';


export default function SelectCompany() {
    const navigation = useNavigation<any>();
    const [selectedSvsf, setSelectedSvsf] = useState<boolean>(false);
    const [selectedAgro, setSelectedAgro] = useState<boolean>(false);


    const handleCompanySelection = (company: string) => {
        if (company === "Shri Varalakshmi Sago Foods") {
            setSelectedSvsf(true);
            setSelectedAgro(false);
        } else {
            setSelectedAgro(true);
            setSelectedSvsf(false);
        }
        AsyncStorage.setItem('company', company);
        navigation.navigate('Webview');
    };
    return (
        <View style={styles.container}>
            <View style={styles.modalBackground}>

                <Text style={styles.title}>Choose Your Company</Text>

                <View style={styles.companyList}>
                    <Pressable style={[styles.companyItem, { borderColor: selectedSvsf ? "#009333" : "#fff" }]} onPress={() => handleCompanySelection('Shri Varalakshmi Sago Foods')}>
                        <Image source={require('../../assets/Images/Logo.png')} style={styles.arrowIcon} />

                        <Text style={styles.companyText}>Shri Varalakshmi Sago Foods</Text>
                    </Pressable>
                    <Pressable style={[styles.companyItem, { borderColor: selectedAgro ? "#009333" : "#fff" }]} onPress={() => handleCompanySelection('Purity Agro Ventures')}>
                        <Image source={require('../../assets/Images/Logo2.png')} style={styles.arrowIcon2} />

                        <Text style={styles.companyText}>Purity Agro Ventures</Text>
                    </Pressable>


                </View>
                {/* {(selectedSvsf || selectedAgro) && (
                    <Pressable style={styles.btn} onPress={() => navigation.navigate('Webview')} >
                        <Text style={styles.btnText}>Continue</Text>
                    </Pressable>
                )} */}
            </View>

        </View>
    );
}
