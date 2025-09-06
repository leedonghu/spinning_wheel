import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
        container: {        
            flex: 1, // 화면의 남은 공간을 모두 차지
            marginTop: 50, 
            alignItems: 'center', // 수평 가운데 정렬
            justifyContent: 'flex-start' // 수직 상단 정렬
        },
        triangle:{width: 0, 
            height: 0, 
            borderLeftWidth: 10, 
            borderRightWidth: 10, 
            borderTopWidth: 20, 
            borderLeftColor: 'transparent', 
            borderRightColor: 'transparent', 
            borderTopColor: 'red',
            marginBottom: -32,
            zIndex: 2
        },
        wheel: { marginBottom: 20 },
        inputContainer: {
            flexDirection: 'row', // 가로로 배치
            alignItems: 'center', // 세로 중앙 정렬
            borderWidth: 0.5,
            borderColor: 'gray',
            borderRadius: 5,
            padding: 5,
            width: '80%',
            // height: 50,
        },
        input: { 
            flex: 1, // 남은 공간 모두 사용
            marginRight: 10, // 버튼과의 간격
        },
        addButton:{
            backgroundColor: '#000000',
            padding: 12,
            borderRadius: 6,
            height: '100%',
        },
        modalView: {
            marginTop: 300,
            margin: 30,
            backgroundColor: 'white',
            borderRadius: 20,
            padding: 35,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 5,
        },
        modalTextStyle: {
            color: '#17191c',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 20
        },
        buttonRow: { 
            flexDirection: 'row', 
            marginTop: 10 
        },
        button: { 
            backgroundColor: '#ccc', 
            padding: 8, 
            marginHorizontal: 10, 
            borderRadius: 4 
        },
        spinButton: { 
            marginTop: 20, 
            backgroundColor: '#64b5f6', 
            padding: 12, 
            borderRadius: 10 , 
            width: '40%', 
            alignItems: 'center'
        },
        stopButton: { 
            marginTop: 20, 
            backgroundColor: '#f80202ff', 
            padding: 12, 
            borderRadius: 10, 
            width: '40%', 
            alignItems: 'center' 
        },
        buttonText: { 
            color: '#fff' , 
            fontWeight: 'bold' 
        },
        listContainer: { 
            flexDirection: 'row', 
            flexWrap: 'wrap', 
            justifyContent: 'flex-start', 
            padding: 8 
        },
        itemBox: { 
            flexDirection: 'row', 
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '33%',
            borderWidth: 1,
            borderColor: '#eee',
            padding: 4,
            marginTop: 20, 
        },
        deleteButton: {
            backgroundColor: 'red',
            paddingHorizontal: 4,
            paddingVertical: 4,
            borderRadius: 4,
        },
        deleteButtonText: {
            color: 'white',
            fontWeight: 'bold',
        },
        itemText: {
            flex: 1,
            marginRight: 10,
            overflow: 'hidden',
        },
    });