import { useEffect, useState } from "react";
import ReactGridLayout, { useContainerWidth } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import './char.css';
import './cards.css';
import './App.css';

const DEFAULT_CARDS = ["GCG01B-C001", "GCG01B-C002", "GCG01B-C003"]

function HandCard({ grid_id, col, id, delFn }) {

    const [selected, setSelected] = useState(false);

    const content =
        <img
            src={"./translations/" + col + "/" + col + "-" + id + ".png"}
            alt={"spells"}
            width={225}
            className="char-content-img"
        >
        </img>;

    function onClick() {
        setSelected(!selected);
    }

    return (<div
        className={"char-" + (selected ? "active" : "idle")}
        onClick={() => onClick()}
    >
        <img
            src={"https://raw.githubusercontent.com/Turpentina/turplector/main/backend/images/" + col + "/" + col + "-" + id + "(1).png"}
            alt={id}
            width={200}
            height={"auto"}
            className="char-img"
        />
        <div className="char-content">
            {selected ? content : ""}
        </div>
        <div className="del-button" onClick={() => { delFn(grid_id) }}>&times;</div>
    </div >)
}

function CharacterCard({ grid_id, col, id, delFn }) {

    const [selected, setSelected] = useState(false);

    const content =
        <img
            src={"./translations/" + col + "/" + col + "-" + id + ".png"}
            alt={"spells"}
            width={225}
            className="char-content-img"
        >
        </img>;

    function onClick() {
        setSelected(!selected);
    }

    return (<div
        className={"char-" + (selected ? "active" : "idle")}
        onClick={() => onClick()}
    >
        <img
            src={"https://raw.githubusercontent.com/Turpentina/turplector/main/backend/images/" + col + "/" + col + "-" + id + "(3).png"}
            alt={id}
            width={200}
            height={"auto"}
            className="char-img"
        />
        <div className="del-button" onClick={() => { delFn(grid_id) }}>&times;</div>
        <div className="char-content">
            {selected ? content : ""}
        </div>
    </div >)
}


function MyGrid() {
    const { containerRef, mounted } = useContainerWidth();

    const init_layout = [
        { i: "add-char-placeholder", x: 0, y: 0, w: 1, h: 1, static: true },
        { i: "add-card-placeholder", x: 0, y: 3, w: 1, h: 1, static: true },
    ];
    const [layout, setLayout] = useState(init_layout);
    const [character_cards_ids, setCharCardsIDs] = useState(DEFAULT_CARDS);
    const [added_cards_ids, setAddedCardsIDs] = useState([]);

    useEffect(() => {
        let copyLayout = init_layout;
        let card_pos = 0;
        console.log(added_cards_ids);
        console.log(character_cards_ids);
        for (const item_id of added_cards_ids) {
            card_pos += 1;
            copyLayout.push(card_data(item_id, card_pos));
        }
        let char_pos = 0;
        for (const item_id of character_cards_ids) {
            char_pos += 1;
            copyLayout.push(char_data(item_id, char_pos));
        }
        setLayout(copyLayout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [added_cards_ids, character_cards_ids])

    function card_data(id, pos) {
        return { i: id, x: 1.5 + 3 * (pos - 1), y: 3, w: 1, h: 1, static: true };
    }

    function char_data(id, pos) {
        return { i: id, x: 1.5 + 3 * (pos - 1), y: 0, w: 1, h: 1, static: true };
    }

    function onClickAddCard() {
        var exists = false;
        var req_col = null;
        var req_id = null;
        while (!exists) {
            var requested_card = prompt("Card ID:");
            if (requested_card !== null) {
                console.log(requested_card);
                req_col = requested_card.split("-")[0];
                req_id = requested_card.split("-")[1];
                if (req_col !== undefined && req_id !== undefined) {
                    exists = true;
                }
                else {
                    alert("Requested card '" + requested_card + "' doesn't exist or has no translation available...");
                }
            }
            else { return; }
        }
        var item_id = req_col + "-" + req_id + "-01";
        if (added_cards_ids.indexOf(item_id) !== -1) {
            item_id = req_col + "-" + req_id + "-02";
        }
        setAddedCardsIDs([...added_cards_ids, item_id]);
    }

    function onClickAddChar() {
        var exists = false;
        var req_col = null;
        var req_id = null;
        while (!exists) {
            var requested_card = prompt("Card ID:");
            if (requested_card !== null) {
                console.log(requested_card);
                req_col = requested_card.split("-")[0];
                req_id = requested_card.split("-")[1];
                if (req_col !== undefined && req_id !== undefined) {
                    exists = true;
                }
                else {
                    alert("Requested card '" + requested_card + "' doesn't exist or has no translation available...");
                }
            }
            else { return; }
        }
        const item_id = req_col + "-" + req_id;
        setCharCardsIDs([...character_cards_ids, item_id]);
    }


    function AddCardPlaceholder() {
        return <div
            className="add-card-placeholder"
            onClick={() => { onClickAddCard() }}
        >+</div>;
    }
    function AddCharPlaceholder() {
        return <div
            className="add-card-placeholder"
            onClick={() => { onClickAddChar() }}
        >+</div>;
    }

    function AddedCards() {
        return (added_cards_ids.map(item_id => {
            const col = item_id.split("-")[0];
            const id = item_id.split("-")[1];
            return (
                <div
                    key={item_id}
                >
                    <HandCard grid_id={item_id} col={col} id={id} delFn={DelCard} />
                </div >
            );
        }));
    }

    function CharacterCards() {
        return (character_cards_ids.map(item_id => {
            const col = item_id.split("-")[0];
            const id = item_id.split("-")[1];
            return (
                <div
                    key={item_id}
                    data-grid={char_data(item_id)}
                >
                    <CharacterCard grid_id={item_id} col={col} id={id} delFn={DelCard} />
                </div >
            );
        }));
    }


    function CheckAddCharPlaceholder() {
        if (character_cards_ids.length !== 3) {
            return (<div key="add-char-placeholder">
                <AddCharPlaceholder />
            </div>);
        }
        else {
            return <></>;
        }
    }

    function DelCard(id) {
        if (character_cards_ids.indexOf(id) !== -1) {
            setCharCardsIDs(character_cards_ids => character_cards_ids.filter(item => item !== id))
        }
        if (added_cards_ids.indexOf(id) !== -1) {
            setAddedCardsIDs(added_cards_ids => added_cards_ids.filter(item => item !== id))
        }
        let copyLayout = [...layout];
        copyLayout = copyLayout.filter(item => item.i !== id);
        setLayout(copyLayout);
    }

    return (
        <div ref={containerRef}
            style={{ position: "absolute", left: 0, top: 0 }}>
            {mounted && (
                <ReactGridLayout
                    layout={layout}
                    width={1200}
                    gridConfig={{ cols: 15, rowHeight: 100 }}
                >
                    {CheckAddCharPlaceholder()}
                    {CharacterCards()}
                    <div key="add-card-placeholder">
                        <AddCardPlaceholder />
                    </div>
                    {AddedCards()}
                </ReactGridLayout>
            )}
        </div >
    );
}

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <MyGrid />
            </header>
        </div>
    );
}

export default App;
