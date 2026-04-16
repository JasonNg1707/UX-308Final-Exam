import { AppRegistry } from 'react-native';
import App from './components/App';

AppRegistry.registerComponent('GlowStudioApp', () => App);
AppRegistry.runApplication('GlowStudioApp', {
  rootTag: document.getElementById('root')
});