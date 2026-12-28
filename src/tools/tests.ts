import * as fs from "node:fs";
import * as assert from "node:assert";

import { toKebabCase } from "@/util/string";
import { parseMarkdownYaml, YAMLData } from "@/util/mdyaml";
import { DRAWINGS } from "@/app/art/drawingData";
import { exit } from "process";
import { cryptoUtil } from "@/util/crypto";
import { condiClass } from "@/util/dom";
import { getEmailAsync } from "@/components/ProtectedEmail";

type TestResult = boolean | undefined | void
type TestFunction = (() => TestResult) | (() => Promise<TestResult>);

type UnitTest = {
    name: string,
    func: TestFunction
};

let tests: UnitTest[] = [];

function addTest(name: string, func: TestFunction) {
    tests.push({
        name: name,
        func: func
    });
}

async function runTest(test: UnitTest): Promise<boolean> {
    const start = Date.now();

    let ok = true;

    try {
        const res = test.func();

        if(res === false) {
            throw "Returned false";
        }
    } catch(e) {
        ok = false;
        console.error(e);
    }

    const time = Date.now() - start;

    console.log(`${test.name}: ${ok ? "Ok" : "FAIL"} ${time / 1000}s`);

    return ok;
}


export async function runUnitTests() {
    console.log("------------------- Running unit tests -------------------");

    let total = 0;
    let successful = 0;
    let fails = 0;

    for(const test of tests) {
        total += 1;

        const res = await runTest(test);
        let ok = false;

        if(res as any instanceof Promise) {
            ok = await res;
        } else {
            ok = res;
        }

        if(ok) {
            successful += 1;
        } else {
            fails += 1;
        }
    }

    console.log("");
    console.log(`Total: ${total} Successful: ${successful} Failed: ${fails}`)
    console.log("-----------------------------------------------------------");
}

addTest("kebab", () => {
    const pre = [
      "test",
      "Hello, World",
    ];

    const post = [
        "test",
        "hello-world"
    ];

    if(pre.length != post.length) {
        throw "Length mismatch";
    }

    for(let i = 0; i < pre.length; i++) {
        const kebab = toKebabCase(pre[i]);
        
        if(kebab != post[i]) {
            throw `"${kebab}" != "${post[i]}"`;
        }
    }
});

addTest("mdYaml", async () => {
    const mdNoYaml = await fs.readFileSync("src/testData/md.md").toString("utf-8");
    const parsedNoYaml = parseMarkdownYaml(mdNoYaml);
    
    if(Object.keys(parsedNoYaml.data).length != 0) {
        throw `Data of md.md should be empty. Got: ${parsedNoYaml.data}`;
    }

    if(parsedNoYaml.content != "# Normal markdown") {
        throw `Content mismatch for md.md: ${parsedNoYaml.data}`;
    }

    const mdYaml = await fs.readFileSync("src/testData/mdYaml.md").toString("utf-8");
    const parsedMdYaml = parseMarkdownYaml(mdYaml);

    if(parsedNoYaml.content != "# Normal markdown") {
        throw `Content mismatch for md.md: ${parsedNoYaml.data}`;
    }

    if(parsedMdYaml.content.trim() != "content\nhi there") {
        throw `Content mismatch for mdYaml.md: ${parsedMdYaml.content}`;
    }

    const expectedData: YAMLData = {
        key: "value",
        a: "b",
        int: 0.1,
        bool: false,
        quotes: "-1"
    };

    for(const [k, v] of Object.entries(expectedData)) {
        if(parsedMdYaml.data[k] === undefined) {
            throw `Missing '${k}' in data: ${JSON.stringify(parsedMdYaml.data)}`;
        }

        if(parsedMdYaml.data[k] !== v) {
            throw `Value mismatch for ${k}: "${parsedMdYaml.data[k]}" != "${v}"`;
        }
    }

    for(const [k, v] of Object.entries(parsedMdYaml.data)) {
        if(expectedData[k] === undefined) {
            throw `Excessive data key "${k}"`;
        }
    }
});

addTest("art", () => {
    for(const drawing of DRAWINGS) {
        const date = new Date(drawing.date);

        if(isNaN(date as any)) { // isNaN() also checks dates
            throw `Invalid date: '${drawing.date}'. Drawing: '${drawing.title}'`;
        }

        const src = "public" + drawing.src;

        if(!fs.existsSync(src)) {
            throw `File not found: ${src}`;
        }
    }
});

addTest("cryptoBuf", async () => {
    const input = new Uint8Array([1, 2, 3, 49, 74]);
    
    const validKey = await cryptoUtil.keyFromPassword("HelloWorld");
    const invalidKey = await cryptoUtil.keyFromPassword("HelloWorld5555555555");
    
    const encrypted = await cryptoUtil.encryptChunk(validKey, input);

    const decrypted = await cryptoUtil.decryptChunk(validKey, encrypted);
    const wrongDecrypted = await cryptoUtil.decryptChunk(invalidKey, encrypted);
    
    if(!decrypted) {
        throw "Decryption failed";
    }

    if(wrongDecrypted) {
        throw "Decryption successful for wrong key";
    }

    if(decrypted.byteLength != input.length) {
        throw "Size mismatch";
    }

    for(let i = 0; i < input.length; i++) {
        if(decrypted[i] != input[i]) {
            throw "Buffers differ"
        }
    }
});

addTest("cryptoStr", async () => {
    const input = "Hello There\n1234 ąęiłśćńżź\n_=";

    const validKey = await cryptoUtil.keyFromPassword("HelloWorldA");
    const invalidKey = await cryptoUtil.keyFromPassword("Hello");

    const encrypted = await cryptoUtil.encryptString(validKey, input);

    const decrypted = await cryptoUtil.decryptString(validKey, encrypted);
    const wrongDecrypted = await cryptoUtil.decryptString(invalidKey, encrypted);
    
    if(!decrypted) {
        throw "Decryption failed";
    }

    if(wrongDecrypted) {
        throw "Decryption successful for wrong key";
    }

    if(decrypted != input) {
        throw "String mismatch";
    }
});

addTest("condiClass", () => {
    const cls = condiClass({
        "hello": true,
        "bye": false,
        "thing": false,
        "yay": true
    });

    assert.equal(cls, "hello yay")
});

addTest("email", async () => {
   const res = await getEmailAsync();
   
   if(!res) {
       throw "Decryption failed";
   }

   if(!res.includes("@") || !res.includes(".")) {
       throw "Invalid email";
   }
});
