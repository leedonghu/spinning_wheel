import SQLite from 'react-native-sqlite-storage';

// 데이터베이스 열기
export const db = SQLite.openDatabase(
  { name: 'Items.db', location: 'default' },
  () => { console.log('Database opened'); },
  error => { console.log(error); }
);

// 테이블 생성
export const createTable = () => {
    db.transaction(tx => {
        tx.executeSql(
        'CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT);'
        );
    });
}

// 데이터 추가
export const addItem = (name) => {
    db.transaction(tx => {
        tx.executeSql('INSERT INTO items (name) VALUES (?);', [name]);
    });
};


// 데이터 조회
export const getItems = (callback) => {
    db.transaction(tx => {
        tx.executeSql('SELECT * FROM items;', [], (tx, results) => {
            const items = [];
            for (let i = 0; i < results.rows.length; i++) {
                items.push(results.rows.item(i));
                console.log(results.rows.item(i));
            }
            // 쿼리 결과를 callback 함수로 전달
            callback(items);
        });
    });
};

export const deleteItem = (id) => {
    db.transaction(tx => {
        tx.executeSql('DELETE FROM items WHERE id = ?;', [id]);
    });
};



