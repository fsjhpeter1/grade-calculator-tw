import test from 'node:test'; import assert from 'node:assert/strict';
import {weightedAverage,letterGrade,neededScore} from '../src/index.js';
test('weighted average by credits',()=>assert.equal(weightedAverage([{score:90,credits:3},{score:80,credits:2}]),86));
test('plain average defaults to weight 1',()=>assert.equal(weightedAverage([{score:100},{score:60}]),80));
test('letter grades',()=>{assert.equal(letterGrade(92).zh,'優');assert.equal(letterGrade(86).letter,'B');assert.equal(letterGrade(59).pass,false);});
test('needed score planning',()=>{const r=neededScore({earnedPoints:800,earnedCredits:10,remainingCredits:10,target:85});assert.equal(r.needed,90);assert.equal(r.possible,true);});
test('invalid input throws',()=>{assert.throws(()=>weightedAverage([]),RangeError);assert.throws(()=>letterGrade(101),RangeError);});
