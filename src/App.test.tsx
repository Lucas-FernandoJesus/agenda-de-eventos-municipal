import {describe, expect, it} from 'vitest'
import App from './App'

describe('App',() => {
    it('exporta o componente principal', () =>{
        expect(App).toBeTypeOf('function')
    })
})