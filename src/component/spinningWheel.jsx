// ...existing code...
import React, { useState, useRef, useEffect } from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView, StyleSheet, Modal, } from 'react-native';
import Svg, { Path, Text as SvgText, TextPath, G, Defs, Circle } from 'react-native-svg';
import Animated, { useSharedValue,
    withTiming,
    withRepeat,
    useAnimatedProps,
    runOnJS,
    cancelAnimation,
    Easing
} from 'react-native-reanimated';
import { db, addItem, getItems, deleteItem, createTable } from '../db/db';
import { styles } from '../css/spinningWheelCss'; // CSS 파일에서 styles 가져오기

export default function SpinningWheel() {

    const [spinning, setSpinning] = useState(false);
    const [finalAngle, setFinalAngle] = useState(0);
    const [selectedItem, setSelectedItem] = useState(null);
    const angle = useSharedValue(0);
    const [text, setText] = useState('');
    const inputRef = useRef(null);
    const [canStop, setCanStop] = useState(true);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const [dbItems, setDbItems] = useState([]);

    const items = () => {
        if(dbItems.length == 0) {
            return [{id : "base", name: ""},
                {id : "base", name: ""},
            ];
        }else if(dbItems.length == 1){
            return [{id : "base", name: ""},
                {id: dbItems[0].id, name: dbItems[0].name},
            ]
        }else {
            return dbItems.map(item => ({ id: item.id, name: item.name }));
        }
    }

    const colors = ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF", "#FF9F40", "#a340ffff"];


    useEffect(() => {
        createTable(); // 앱 시작 시 테이블 생성
        loadItems(); // 테이블 생성 후 데이터 불러오기
    }, []);

    // 데이터 불러오는 함수
    const loadItems = () => {
        console.log("loadItems : " + dbItems.length);
        getItems(loadedItems => {
            setDbItems(loadedItems);
        });
    };

    
    const radius = 120;
    const cx = 150;
    const cy = 150;
    const arc = 360 / items().length;
    const animatedStyle = useAnimatedProps(() => ({
        transform: [
            { rotate: `${angle.value}deg` }
        ]
    }));

    const addItemFunc = () => {
        if (text.trim().length > 0) {
            addItem(text); // db.jsx의 addItem 함수 호출
            setText(''); // 입력 필드 초기화
            loadItems(); // 데이터 추가 후 목록 새로고침
        }     
    }

    const handleDeleteItem = (id) => {
        if(id === 'base') return;
        deleteItem(id); // db.jsx의 deleteItem 함수 호출
        loadItems(); // 데이터 삭제 후 목록 새로고침
    };


     const spin = () => {
        if (spinning) return;
        setSpinning(true);
        setSelectedItem(null); // 회전 시작 시 선택된 아이템 초기화
        setCanStop(true); // spin 시작 시 stop 가능하게
        // 무한 회전 시작
        angle.value = withRepeat(
            withTiming(angle.value + 360, {
                duration: 500,
                easing: Easing.linear,
            }),
            -1, // -1 = 무한 반복
            false // false = 각도 누적 안 하고 다시 0에서 시작
        );
    }
    
    const modalControll = () =>{
        setIsModalVisible(true);

        setTimeout(() => {
            setIsModalVisible(false);
        }, 3000);
    }

    const stop = () => {
        if (!spinning) return;
        setCanStop(false); // stop 누르면 비활성화
        // 현재 애니메이션 취소
        cancelAnimation(angle);

        const extra = 360 * (2 + Math.random()); // 1~2바퀴 랜덤
        const stopAt = angle.value + extra;

        angle.value = withTiming(stopAt, {
            duration: 4500, // 감속 시간 (2초, 원하는 만큼 조절)
            easing: Easing.out(Easing.cubic), // 감속 느낌
        }, (finished) => {
            if (finished) {
                runOnJS(setSpinning)(false);
                runOnJS(setFinalAngle)(stopAt);
                runOnJS(getSelectedItem)(stopAt); // 돌림판이 멈췄을 때 선택된 아이템 구하기
                runOnJS(setCanStop)(true); // 멈춘 뒤에 다시 활성화
                runOnJS(modalControll)();
            }
        });
    };

    // 돌림판이 멈췄을 때 triangle에 걸린 아이템 구하기
    const getSelectedItem = (angleValue) => {
        const localItems = items();
        const activeItems = localItems.filter(item => item.id !== 'base');

        if (activeItems.length === 1) {
            // 활성 아이템이 1개일 때 처리
            setSelectedItem(activeItems[0]);
        } else {
            const arc = 360 / localItems.length;
    
    //          SVG에서 0도는 **오른쪽(3시 방향)**입니다.
    //          하지만 돌림판의 삼각형(화살표)은 **위쪽(12시 방향)**에 있습니다.
    //          그래서 실제로는 90도(1/4바퀴) 만큼 각도를 보정해야
    //          삼각형 아래에 위치한 아이템과 index가 일치합니다.
            const pointerAngle = (360 - ((angleValue + 90) % 360)) % 360;
            const index = Math.floor(pointerAngle / arc) % localItems.length;
            if(index < 0) index += localItems.length; // 음수 인덱스 보정
            setSelectedItem(localItems[index]);
        }
    };

    const hasActiveItems = () => {
        const localItems = items();
        return localItems.some(item => item.id !== 'base');
    };

    // ...existing code...
    return (
        <View style={styles.container}>
            <Text style={styles.triangle}></Text>
            <Animated.View
                style={[{
                    width: 300,
                    height: 300,
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    zIndex: 1,
                },
                animatedStyle
            ]}
            >
                <Svg
                    width={300}
                    height={300}
                    viewBox="0 0 300 300"
                >
                    <G>
                        {/* ...돌림판 Path, Text 등 기존 코드... */}
                        {items().map((item, index) => {
                            const startAngle = arc * index;
                            const endAngle = startAngle + arc;
                            const largeArcFlag = arc > 180 ? 1 : 0;
                            const x1 = cx + radius * Math.cos((Math.PI / 180) * startAngle);
                            const y1 = cy + radius * Math.sin((Math.PI / 180) * startAngle);
                            const x2 = cx + radius * Math.cos((Math.PI / 180) * endAngle);
                            const y2 = cy + radius * Math.sin((Math.PI / 180) * endAngle);
                            const pathData = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
    
                            const midAngle = (startAngle + endAngle) / 2;
                            const textX = cx + (radius / 2) * Math.cos((Math.PI / 180) * midAngle);
                            const textY = cy + (radius / 2) * Math.sin((Math.PI / 180) * midAngle);
    
                            return (
                                <React.Fragment key={index}>
                                    {dbItems.length < 2 && <Path d={pathData} fill={colors[0]}  />}
                                    {dbItems.length >= 2 && <Path d={pathData} fill={colors[index % colors.length]} />}
                                    <SvgText
                                        x={textX}
                                        y={textY}
                                        fill="white"
                                        fontSize="14"
                                        textAnchor="middle"
                                        alignmentBaseline="middle"
                                        transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                                    >
                                        {item.name}
                                    </SvgText>
                                </React.Fragment>
                            );
                        })}
                    </G>
                </Svg>
            </Animated.View>
            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="새 아이템 입력"
                    ref={inputRef}  
                    onChangeText={text => setText(text)}
                    style={styles.input}
                    onSubmitEditing={addItemFunc}
                    blurOnSubmit={true}
                    multiline={false}
                    // style={styles.input}
                    value={text}
                />
                <TouchableOpacity onPress={addItemFunc} style={styles.addButton}>
                    <Text style={styles.buttonText}>➕</Text>
                </TouchableOpacity>
            </View>
            
            {spinning ? 
            <TouchableOpacity style={styles.stopButton} onPress={stop} disabled={!spinning || !canStop}>
                <Text style={styles.buttonText}>{'STOP'}</Text>
            </TouchableOpacity> 
            : 
            <TouchableOpacity style={styles.spinButton} onPress={spin} disabled={spinning || !hasActiveItems()}>
                <Text style={styles.buttonText}>{'SPIN'}</Text>
            </TouchableOpacity>}

            <View style={{flex: 1, width: '100%'}}>
                <ScrollView contentContainerStyle={styles.listContainer}>
                    {dbItems.length >0 && items().filter(item => item.id != 'base').map((item, index) => (
                        <View key={index} style={styles.itemBox}>
                            <Text style={styles.itemText} numberOfLines={1}>{item.name}</Text>
                            <TouchableOpacity 
                                onPress={() => handleDeleteItem(item.id)} 
                                style={styles.deleteButton}
                            >
                                <Text style={styles.deleteButtonText}>x</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </ScrollView>
            </View>

            <Modal
                animationType="slide"
                visible={isModalVisible}
                transparent={true}
            >
                <View style={styles.modalView}>
                    <View>
                        <Text style={styles.modalTextStyle}>{selectedItem?.name}</Text>
                    </View>
                </View>
            </Modal>
        </View>
    );
}
