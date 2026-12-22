import {useState} from 'react';
import ThemeContext from './context/ThemeContext';
import type {ThemeType} from './context/ThemeContext';
import {themes} from './context/themes';
import Headline from './components/Headline';
import Paragraph from './components/Paragraph';
import ThemeButton from './components/ThemeButton';

interface State {
	theme:ThemeType;
}

function App() {
	
	const [state,setState] = useState<State>({
		theme:themes.dark
	})

	const toggleTheme = () => {
		if(state.theme === themes.dark) {
			setState({
				theme:themes.light
			})
		} else {
			setState({
				theme:themes.dark
			})
		}
	
	}

	return (
		<>
			<ThemeContext.Provider value={state.theme}>
				<Headline>Describing the UI</Headline>
				<Paragraph>React is a JavaScript library for rendering user interfaces (UI). UI is built from small units like buttons, text, and images. React lets you combine them into reusable, nestable components. From web sites to phone apps, everything on the screen can be broken down into components. In this chapter, you’ll learn to create, customize, and conditionally display React components.
				</Paragraph>
				<ThemeButton toggleTheme={toggleTheme}/>
			</ThemeContext.Provider>
		</>
	)
}

export default App
